User Management CRUD Application
A simple web application to manage users with Create, Read, Update, and Delete operations.
What This App Does
•	Add new users with name, email, age, and course
•	View all users in a table
•	Edit existing user information
•	Delete users
•	All data is stored in MongoDB
Tech Stack
Frontend: React + Vite
Backend: Node.js + Express
Database: MongoDB
Setup Instructions
1. Install Requirements
•	Node.js
•	MongoDB
2. Server Setup
	cd server
	npm install
Create a .env file:
PORT=8000
MONGO_URL=mongodb://localhost:27017/crud_db
3. Frontend Setup
	cd frontend
	npm install
Run the Application
Start Server:
	cd server
	node index.js
Start Frontend:
	cd frontend
	npm run dev
Open browser at: http://localhost:5173
API Endpoints
•	GET /api/users - Get all users
•	POST /api/create - Create user
•	PUT /api/update/:id - Update user
•	DELETE /api/delete/:id - Delete user
How to Use
•	Add User - Click "Add User" button, fill form, submit
•	Edit User - Click pencil icon, modify data, update
•	Delete User - Click trash icon, confirm deletion

