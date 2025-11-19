const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

// ---------------------------------------------------
// Create Task
// ---------------------------------------------------
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, status, dueDate, user } = req.body;

    // Teacher assigns task → use the student id passed from frontend
    // Student creates task → fallback to logged-in user id
    const ownerId = user || req.user._id;

    const task = new Task({
      title,
      description,
      status,
      dueDate,
      user: ownerId,
    });

    await task.save();
    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// ---------------------------------------------------
// GET Tasks
// ---------------------------------------------------
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { teacherView } = req.query;

    if (teacherView === "true" && req.user.role === "teacher") {
      const students = await User.find({ teacherId: req.user._id }).select("_id email");
      const studentIds = students.map(s => s._id);

      const studentTasks = await Task.find({ user: { $in: studentIds } })
        .sort({ createdAt: -1 })
        .populate({ path: "user", select: "email" });

      return res.json(studentTasks);
    }

    const userTasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(userTasks);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
});

// ---------------------------------------------------
// UPDATE task
// ---------------------------------------------------
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, dueDate },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// ---------------------------------------------------
// DELETE task
// ---------------------------------------------------
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
