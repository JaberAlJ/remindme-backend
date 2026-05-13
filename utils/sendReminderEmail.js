import transporter from "../config/email.js";

const sendReminderEmail = async (userEmail, reminder) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: `🔔 Reminder: ${reminder.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; ">
        <h2 style="background-color: #ff8c00; color: #fff; text-align: center; padding: 10px; border-radius: 10px;">🔔 Reminder Alert</h2>
        <p>Hello,</p>
        <p>This is a reminder for your upcoming reminder:</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 5px solid #ff8c00; margin: 20px 0;">
          <h3 style="margin-top: 0;">${reminder.title}</h3>
          <p><strong>Description:</strong> ${reminder.description || "No description"}</p>
          <p><strong>Category:</strong> ${reminder.category}</p>
          <p><strong>Priority:</strong> <span style="text-transform: capitalize; color: ${reminder.priority === 'high' ? '#f5365c' : reminder.priority === 'medium' ? '#fb6340' : '#2dce89'}">${reminder.priority}</span></p>
          <p><strong>Due Date:</strong> ${new Date(reminder.dueDate).toLocaleString()}</p>
        </div>
        
        <p>Stay organized and keep up the great work!</p>
        <p style="font-size: 12px; color: #888;">This is an automated email from RemindMe App.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to "${userEmail}" for reminder: "${reminder.title}"`);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
};

export default sendReminderEmail;
