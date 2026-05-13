import cron from "node-cron";
import Reminder from "../models/Reminder.js";
import sendReminderEmail from "./sendReminderEmail.js";
import moment from "moment";

const startReminderScheduler = () => {
  // Run every minute
  cron.schedule("* * * * *", async () => {
    console.log("Checking for upcoming reminders...");

    try {
      const now = moment();
      
      // Find all pending reminders
      const reminders = await Reminder.find({
        status: "pending",
      }).populate("createdBy", "email");

      for (const reminder of reminders) {
        const dueDate = moment(reminder.dueDate);
        const remindBeforeMinutes = reminder.remindBefore || 0;
        
        // Calculate the time when the notification should be sent
        const notificationTime = dueDate.clone().subtract(remindBeforeMinutes, "minutes");

        // If it's time to send the email (within the reminder window)
        if (!reminder.emailSent && now.isSameOrAfter(notificationTime) && now.isBefore(dueDate)) {
          if (reminder.createdBy && reminder.createdBy.email) {
            const success = await sendReminderEmail(reminder.createdBy.email, reminder);
            
            if (success) {
              reminder.emailSent = true;
              reminder.lastEmailSentAt = new Date();
              
              // If not recurring, mark as completed
              if (reminder.recurring === "none") {
                reminder.status = "completed";
              }
              
              await reminder.save();
            }
          }
        } 
        // If the due date has passed
        else if (now.isSameOrAfter(dueDate)) {
          if (reminder.recurring !== "none") {
            // Update to next occurrence and reset emailSent status
            let nextDate = dueDate.clone();
            if (reminder.recurring === "daily") nextDate.add(1, "days");
            if (reminder.recurring === "weekly") nextDate.add(1, "weeks");
            if (reminder.recurring === "monthly") nextDate.add(1, "months");

            reminder.dueDate = nextDate.toDate();
            reminder.emailSent = false;
            await reminder.save();
            console.log(`Recurring reminder "${reminder.title}" updated to ${nextDate.format()} and email status reset.`);
          } else {
            // For non-recurring, if not already completed, mark as overdue
            if (reminder.status !== "completed") {
              reminder.status = "overdue";
              await reminder.save();
              console.log(`Reminder "${reminder.title}" marked as overdue.`);
            }
          }
        }
      }
    } catch (error) {
      console.error("Scheduler error:", error);
    }
  });
};

export default startReminderScheduler;
