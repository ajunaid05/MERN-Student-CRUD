const express = require("express");

// Import all 5 functions
const { 
    create, 
    getAllUsers, 
    getUserbyId, 
    update, 
    deleteUser 
} = require("../controller/userController.js"); 

const route = express.Router();

// Create & Read
route.post("/create", create);
route.get("/users", getAllUsers);
route.get("/user/:id", getUserbyId);

// Update (PUT)
route.put("/update/:id", update);

// Delete (DELETE)
route.delete("/delete/:id", deleteUser);

module.exports = route;