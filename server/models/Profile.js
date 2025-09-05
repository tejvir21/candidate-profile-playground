const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  education: { type: String, default: "" },
  skills: [{ type: String, default: "" }],
  summary: { type: String, default: "" },
  projects: [
    {
      title: { type: String, default: "" },
      skills: [{ type: String, default: "" }],
      description: { type: String, default: "" },
      links: {
        github: { type: String, default: "" },
        portfolio: { type: String, default: "" },
      },
    },
  ],
  work: [
    {
      title: { type: String, default: "" },
      company: { type: String, default: "" },
      description: { type: String, default: "" },
      duration: { type: String, default: "" },
    },
  ],
  // Add other fields as required
});

module.exports = mongoose.model("Profile", ProfileSchema);
