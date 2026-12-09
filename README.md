# MongoDB Chat App

A server-rendered web app for creating, viewing, editing, and deleting chat messages. It uses Express for routing, EJS for rendering pages, and MongoDB with Mongoose for storing messages.

## Features

- Create a message with a sender, recipient, and message body.
- View saved messages with their creation date and time.
- Edit a message or delete it after confirming.
- Validate required fields and handle missing chats with HTTP error responses.

## Tech Stack

- **Backend:** Node.js and Express.js
- **Database:** MongoDB and Mongoose
- **Frontend:** EJS, HTML, CSS, and JavaScript
- **Form methods:** `method-override` for `PUT` and `DELETE` requests

## Run Locally

### Prerequisites

- Node.js 22 or newer and npm
- A running local MongoDB instance or a MongoDB Atlas connection URI

### Setup

Clone the repository and install dependencies.

```bash
git clone https://github.com/ahmedrazzaqCodes/mongodb-chat-app.git
cd mongodb-chat-app
npm ci
```

Create a `.env` file in the project root using `.env.example` as a template.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/whatsapp
PORT=8080
```

For local MongoDB, start the MongoDB service before running the app. For MongoDB Atlas, replace `MONGODB_URI` in `.env` with your connection URI. Keep `.env` out of version control.

```bash
npm start
```

Open [http://localhost:8080/chats](http://localhost:8080/chats). Click **Add your new chat** to create your first message.

To add sample messages, run `npm run seed` from the project directory. Each run inserts another set of sample messages.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Redirect to the chat list |
| `GET` | `/chats` | Show all saved messages |
| `GET` | `/chats/new` | Show the new-message form |
| `POST` | `/chats` | Save a new message |
| `GET` | `/chats/:id/edit` | Show the edit form |
| `PUT` | `/chats/:id` | Update a message |
| `DELETE` | `/chats/:id` | Delete a message |

## Project Structure

```text
mongodb-chat-app/
├── models/
│   └── chat.js         # Mongoose schema and model
├── public/
│   ├── app.js          # Delete confirmation
│   └── style.css
├── views/
│   ├── index.ejs       # Chat list
│   ├── edit.ejs        # New-message form
│   └── editmsg.ejs     # Edit-message form
├── .env.example
├── index.js            # Express routes and error handling
├── init.js             # Optional sample data
└── package.json
```

## What I Learned

- How EJS forms send data to Express routes and how those routes read `req.body` and `req.params`.
- Why database writes should finish before redirecting the browser.
- How to use Mongoose validation during both document creation and updates.
- How centralized Express error middleware handles failed requests.

**Built by Ahmed Razzaq**