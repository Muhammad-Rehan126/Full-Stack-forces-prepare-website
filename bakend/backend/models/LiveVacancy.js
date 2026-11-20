import mongoose from "mongoose";

const liveVacancySchema = new mongoose.Schema(
  {
    forceId: {
      type: String,
      enum: ["army", "navy", "airforce"],
      required: true,
    },
    forceName: { type: String, required: true },
    title: { type: String, required: true },
    qualification: { type: String, required: true },
    seats: { type: String, default: "Multiple" },
    deadline: { type: String, required: true },
    status: {
      type: String,
      enum: ["Active", "Upcoming", "Closed"],
      default: "Active",
    },
  },
  { timestamps: true }
);

const LiveVacancy = mongoose.model("LiveVacancy", liveVacancySchema);
export default LiveVacancy;