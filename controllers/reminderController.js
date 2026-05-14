import Reminder from "../models/Reminder.js";

// @desc    Get all reminders for logged in user
// @route   GET /api/reminders
// @access  Private
export const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({ createdBy: req.user._id }).sort({ dueDate: -1 });
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a reminder
// @route   POST /api/reminders
// @access  Private
export const createReminder = async (req, res) => {
  const { title, description, category, priority, dueDate, recurring, remindBefore } = req.body;

  try {
    const reminder = new Reminder({
      title,
      description,
      category,
      priority,
      dueDate,
      recurring,
      remindBefore,
      createdBy: req.user._id,
    });

    const createdReminder = await reminder.save();
    res.status(201).json(createdReminder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a reminder
// @route   PUT /api/reminders/:id
// @access  Private
export const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (reminder) {
      if (reminder.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: "Not authorized" });
      }

      reminder.title = req.body.title || reminder.title;
      reminder.description = req.body.description || reminder.description;
      reminder.category = req.body.category || reminder.category;
      reminder.priority = req.body.priority || reminder.priority;
      reminder.status = req.body.status || reminder.status;
      reminder.dueDate = req.body.dueDate || reminder.dueDate;
      reminder.remindBefore = req.body.remindBefore || reminder.remindBefore;
      reminder.recurring = req.body.recurring || reminder.recurring;

      const updatedReminder = await reminder.save();
      res.json(updatedReminder);
    } else {
      res.status(404).json({ message: "Reminder not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a reminder
// @route   DELETE /api/reminders/:id
// @access  Private
export const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (reminder) {
      if (reminder.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: "Not authorized" });
      }

      await reminder.deleteOne();
      res.json({ message: "Reminder removed" });
    } else {
      res.status(404).json({ message: "Reminder not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
