const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    cnic: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String },
    department: { type: String },
    designation: { type: String },
    address: {
  type: String,
},

joiningDate: {
  type: String,
},

status: {
  type: String,
  enum: ["Active", "Inactive"],
  default: "Active",
},

    workingHours: { type: String },
    employmentStatus: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    salary: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
