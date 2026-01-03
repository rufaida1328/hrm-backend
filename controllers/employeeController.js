import Employee from "../models/Employee.js";

// ADD
export const addEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET
export const getEmployees = async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
};

// UPDATE
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE ROLE (ADMIN ONLY)
export const updateEmployeeRole = async (req, res) => {
  const { role } = req.body;

  if (!["Admin", "HR", "Employee"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const employee = await Employee.findById(req.params.id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  employee.role = role;
  await employee.save();

  res.json({
    message: "Role updated successfully",
    employee,
  });
};

// DELETE
export const deleteEmployee = async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
};
