import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { employee, date, status } = req.body;

    if (!employee || !date) {
      return res.status(400).json({ message: "Employee & date required" });
    }

    const attendance = await Attendance.create({
      employee,
      date,
      status,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().populate("employee", "name");
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const monthlyReport = async (req, res) => {
  try {
    const { month, year } = req.query;

    const monthMap = {
      January: 0,
      February: 1,
      March: 2,
      April: 3,
      May: 4,
      June: 5,
      July: 6,
      August: 7,
      September: 8,
      October: 9,
      November: 10,
      December: 11,
    };

    const monthIndex = monthMap[month];

    if (monthIndex === undefined) {
      return res.status(400).json({ message: "Invalid month" });
    }

    const startDate = new Date(year, monthIndex, 1);
    const endDate = new Date(year, monthIndex + 1, 0, 23, 59, 59);

    const records = await Attendance.find({
      date: { $gte: startDate, $lte: endDate },
    }).populate("employee");

    const reportMap = {};

    records.forEach((r) => {
      if (!r.employee) return;

      const id = r.employee._id.toString();

      if (!reportMap[id]) {
        reportMap[id] = {
          name: r.employee.name,
          department: r.employee.department || "N/A",
          present: 0,
          absent: 0,
        };
      }

      if (r.status === "Present") reportMap[id].present++;
      if (r.status === "Absent") reportMap[id].absent++;
    });

    res.json(Object.values(reportMap));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
