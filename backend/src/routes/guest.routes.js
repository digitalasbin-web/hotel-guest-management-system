
import express from "express";

import {
  createGuest,
  getAllGuests,
  getGuestById,
  updateGuest,
  deleteGuest,
} from "../controllers/guest.controller.js";

const router = express.Router();

// CREATE guest
router.post("/", createGuest);

// READ all guests
router.get("/", getAllGuests);

// READ single guest by ID
router.get("/:id", getGuestById);

// UPDATE guest by ID
router.put("/:id", updateGuest);

// DELETE guest by ID
router.delete("/:id", deleteGuest);

export default router;
