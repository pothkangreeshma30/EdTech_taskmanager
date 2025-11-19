EdTech Task Manager – MERN Stack Project

This is a full-stack task management system built for an EdTech platform.
Students can sign up and manage their own tasks, while admins/faculty can view tasks from all users.
The project includes authentication, role-based access, and a clean folder structure using the MERN stack.
Project Overview

The EdTech Task Manager is designed to simplify tracking academic or daily tasks.
It allows users to register, log in, and manage tasks while maintaining strict access rules:

Students: can create, view, update, and delete only their tasks

Admins/Faculty: can view all tasks in the system

The backend uses Node.js + Express, connected to MongoDB via Mongoose.
The frontend is built using React.
Key Features
User Authentication

Signup & Login with email and password

Password hashing using bcrypt

JWT-based authentication for session management

Role-Based Access

Student: restricted to their own tasks

Admin/Faculty: access to tasks of all users

Task Management

Add new tasks

View existing tasks

Edit/update tasks

Delete tasks

Secure APIs

Protected backend routes

Token verification middleware
Technologies Used
Frontend

React

Axios

React Hooks

CSS / Tailwind (optional)

Backend

Node.js

Express.js

Mongoose

bcrypt for password hashing

JSON Web Tokens (JWT)

Database

MongoDB Atlas (cloud)
Project Folder Structure:
Mongoose ODM
edtech-task-manager/
 ├── client/          # React frontend
 └── server/          # Node + Express backend
 Inside server:
 server/
 ├── models/          # User, Task schemas
 ├── routes/          # Auth & task routes
 ├── middleware/      # Auth JWT middleware
 ├── controllers/     # Controller logic
 ├── server.js        # Entry file
 └── .env             # Environment variables
 Inside client:
 client/
 ├── src/
 │   ├── components/  # Signup, Login, Task UI
 │   └── App.js
 └── package.json
 How To Run the Project
1️⃣ Start the Backend
cd server
npm install
node server.js
2️⃣ Start the Frontend
cd client
npm install
npm start
Environment Variables (Required)

Create a .env file inside the server folder:
MONGO_URI=your_mongo_db_connection_string
JWT_SECRET=any_secret_key
PORT=5000
API Endpoints
Auth Routes
Method	Endpoint	Description
POST	/auth/signup	Register new user
POST	/auth/login	User login
Task Routes
Method	Endpoint	Description
GET	/tasks	Student → own tasks; Admin → all tasks
POST	/tasks	Create a new task
PUT	/tasks/:id	Update existing task
DELETE	/tasks/:id	Delete task
🔹 User Roles & Access Rules
Role	Permissions
Student	Create, view, edit, delete OWN tasks
Admin	View ALL tasks, manage all tasks
Faculty	Same privileges as Admin
🔹 Status of Project

This project is currently under development with basic functionality implemented.
More features like UI improvements, deadlines, notifications, and progress tracking can be added later.

🔹 Future Enhancements

Add task categories

Add due dates and reminders

Improved UI

Student dashboard & analytics

Admin panel visualization

File upload for assignments




