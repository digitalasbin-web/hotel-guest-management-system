
import mongoose from "mongoose";

const guestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Guest name is required"],
      trim: true,
      minlength: [3, "Name must contain at least 3 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      unique: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [
        /^\+?[0-9]{7,15}$/,
        "Please enter a valid phone number",
      ],
    },

    roomType: {
      type: String,
      required: [true, "Room type is required"],
      enum: {
        values: ["Standard", "Deluxe", "Suite"],
        message: "Invalid room type",
      },
    },

    checkInDate: {
      type: Date,
      required: [true, "Check-in date is required"],
      validate: {
        validator: (value) => !Number.isNaN(value.getTime()),
        message: "Invalid check-in date",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Guest = mongoose.model("Guest", guestSchema);

export default Guest;
