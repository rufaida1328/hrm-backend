import Payroll from "../models/Payroll.js";

// CREATE
export const createPayroll = async (req, res) => {
  try {
    console.log("PAYROLL BODY:", req.body); // DEBUG
    const payroll = await Payroll.create(req.body);
    res.json(payroll);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

// GET
export const getPayrolls = async (req, res) => {
  const payrolls = await Payroll.find().populate(
    "employee",
    "name cnic department designation"
  );
  res.json(payrolls);
};

// DELETE
export const deletePayroll = async (req, res) => {
  await Payroll.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee Payroll deleted" });
};
