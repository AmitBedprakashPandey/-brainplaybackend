import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, default: "" },
    description: { type: String, required: true, default: "" },
    category: { type: String, required: true, default: "sports" },
    startDate: { type: String, required: true, default: "" },
    endDate: { type: String, required: true, default: "" },
    registrationDeadline: { type: String, required: true, default: "" },
    venue: { type: String, required: true, default: "" },
    price: { type: Number, default: null },
    eventImage: { type: String, default: "" },
    organizer: { type: String, required: true, default: "" },
    organizerEmail: { type: String, required: true, default: "" },
    requirements: { type: String },
    prizes: { type: String },
    status: {
      type: String,
      required: true,
      default: "upcoming",
    },
    ageGroups: { type: [String], default: [] },
    participationType: { type: String, default: "individual" },
    genderRestriction: { type: String, default: "both" },
    sportsCategory: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Events", EventSchema);
