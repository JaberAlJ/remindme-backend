# RemindMe Backend

This is the backend for our RemindMe app. It's built with Node.js and handles all the heavy lifting like saving reminders, managing users, and sending email alerts.

## Features

- **User Authentication**: Secure login and sign-up using JWT (JSON Web Tokens).
- **Reminder Management**: Create, Read, Update, and Delete (CRUD) your reminders.
- **Smart Scheduling**: Automatically checks every minute for reminders that need to be sent.
- **Email System**: Sends beautiful HTML emails to your inbox before your tasks are due.
- **Recurring Logic**: Supports daily, weekly, and monthly reminders that automatically reset!
- **Auto-Overdue**: Automatically marks tasks as overdue if you miss them.

## Tech Stack

- **Node.js & Express**: The engine and framework for our server.
- **MongoDB & Mongoose**: Our database to store all your data safely.
- **Nodemailer**: The magic behind sending emails.
- **node-cron**: The clock that tells our scheduler when to run.
- **Moment.js**: Helps us handle dates and times without getting a headache!

## How to Run

1. **Clone the repo** (if you haven't already).
2. **Install dependencies**:

```bash
npm install
```

3. **Setup your environment**: Create a `.env` file in the root folder (see below).
4. **Start the server**:

```bash
npm run dev
```

## What to Setup Before Running

You'll need a `.env` file with these variables:

```env
PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

- Create a [MongoDB](https://www.mongodb.com/) account and get a connection string.
- Generate a `JWT_SECRET` for your jwt tokens. Run this command in the terminal:

```bash
openssl rand -hex 64
```

copy the result into the `JWT_SECRET` variable in the `.env` file.

- Create a [Gmail App Password](https://myaccount.google.com/apppasswords) for your gmail account.

## App Flow

1. **Request**: Frontend sends a request (like "Create Reminder").
2. **Middleware**: We check if you're logged in using your token.
3. **Controller**: The logic runs—validating data and talking to the database.
4. **Database**: Mongoose saves your reminder in MongoDB.
5. **Scheduler**: Every minute, a background task checks if any email needs to be sent!

## Available APIs

### Auth

- `POST /api/auth/register` - Create a new account.
- `POST /api/auth/login` - Login to get your token.

### Reminders

- `GET /api/reminders` - Get all your reminders.
- `POST /api/reminders` - Create a new reminder.
- `PUT /api/reminders/:id` - Update an existing reminder.
- `DELETE /api/reminders/:id` - Remove a reminder.

## Project Structure

- `config/`: Database and Email settings.
- `controllers/`: The main logic for our routes.
- `middleware/`: Auth checks.
- `models/`: Database schemas (User and Reminder).
- `routes/`: URL endpoints definition.
- `utils/`: Helper functions like the email sender and scheduler.
- `server.js`: The entry point of our app.

## References

- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [Nodemailer](https://nodemailer.com/)
- [Node-Cron](https://www.npmjs.com/package/node-cron)
