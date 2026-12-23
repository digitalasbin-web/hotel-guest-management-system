
import mongoose from "mongoose";
import Guest from "../models/Guest.js";

// =================================
// HELPER: Validate MongoDB ObjectId
// =================================
const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// =================================
// HELPER: Handle errors
// =================================
const handleError = (res, error) => {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists",
    });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

// =================================
// CREATE: Register a new guest
// =================================
export const createGuest = async (req, res) => {
  try {
    const newGuest = await Guest.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Guest registered successfully",
      guest: newGuest,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =================================
// READ: Get all guests
// =================================
export const getAllGuests = async (req, res) => {
  try {
    const guests = await Guest.find();

    return res.status(200).json({
      success: true,
      count: guests.length,
      guests,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =================================
// READ: Get single guest by ID
// =================================
export const getGuestById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest ID",
      });
    }

    const guest = await Guest.findById(id);

    if (!guest) {
      return res.status(404).json({
        success: false,
        message: "Guest not found",
      });
    }

    return res.status(200).json({
      success: true,
      guest,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =================================
// UPDATE: Update guest by ID
// =================================
export const updateGuest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest ID",
      });
    }

    const updatedGuest = await Guest.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedGuest) {
      return res.status(404).json({
        success: false,
        message: "Guest not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Guest updated successfully",
      guest: updatedGuest,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// =================================
// DELETE: Delete guest by ID
// =================================
export const deleteGuest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest ID",
      });
    }

    const deletedGuest = await Guest.findByIdAndDelete(id);

    if (!deletedGuest) {
      return res.status(404).json({
        success: false,
        message: "Guest not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Guest deleted successfully",
      guest: deletedGuest,
    });
  } catch (error) {
    return handleError(res, error);
  }
};
