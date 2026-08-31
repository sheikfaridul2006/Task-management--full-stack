import Task from "../models/Task.js";


// GET ALL TASKS
export const getTasks = async (req, res) => {

  try {

    const {
      search,
      status,
      priority
    } = req.query;

    const filter = {
      user: req.user._id
    };

    if (search) {

      filter.$or = [

        {
          title: {
            $regex: search,
            $options: "i"
          }
        },

        {
          description: {
            $regex: search,
            $options: "i"
          }
        }

      ];

    }

    if (status && status !== "All") {
      filter.status = status;
    }

    if (priority && priority !== "All") {
      filter.priority = priority;
    }

    const tasks =
      await Task.find(filter)
        .sort({
          createdAt: -1
        });

    res.json(tasks);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch tasks"
    });

  }
};


// GET SINGLE TASK
export const getTask = async (req, res) => {

  try {

    const task =
      await Task.findOne({
        _id: req.params.id,
        user: req.user._id
      });

    if (!task) {

      return res.status(404).json({
        message: "Task not found"
      });

    }

    res.json(task);

  } catch {

    res.status(500).json({
      message: "Failed to fetch task"
    });

  }
};


// CREATE TASK
export const createTask = async (req, res) => {

  try {

    const {
      title,
      description,
      status,
      priority,
      category,
      dueDate
    } = req.body;

    if (!title?.trim()) {

      return res.status(400).json({
        message: "Task title is required"
      });

    }

    const task =
      await Task.create({

        title,

        description,

        status,

        priority,

        category,

        dueDate: dueDate || null,

        user: req.user._id

      });

    res.status(201).json(task);

  } catch {

    res.status(400).json({
      message: "Failed to create task"
    });

  }
};


// UPDATE TASK
export const updateTask = async (req, res) => {

  try {

    const task =
      await Task.findOneAndUpdate(

        {
          _id: req.params.id,
          user: req.user._id
        },

        req.body,

        {
          new: true,
          runValidators: true
        }

      );

    if (!task) {

      return res.status(404).json({
        message: "Task not found"
      });

    }

    res.json(task);

  } catch {

    res.status(400).json({
      message: "Failed to update task"
    });

  }
};


// DELETE TASK
export const deleteTask = async (req, res) => {

  try {

    const task =
      await Task.findOneAndDelete({

        _id: req.params.id,

        user: req.user._id

      });

    if (!task) {

      return res.status(404).json({
        message: "Task not found"
      });

    }

    res.json({
      message: "Task deleted successfully"
    });

  } catch {

    res.status(500).json({
      message: "Failed to delete task"
    });

  }
};