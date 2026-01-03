const mongoose = require("mongoose");

const payrollSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  basicSalary: Number,
  allowances: Number,
  deductions: Number,
  netSalary: Number,
  month: String,
  year: Number
},
  { timestamps: true }
);

module.exports = mongoose.model("Payroll", payrollSchema);
