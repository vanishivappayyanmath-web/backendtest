const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jsonwebtoken = require('jsonwebtoken');
const cors=require('cors')
const axios = require('axios');
async function connection(){
    await mongoose.connect("mongodb+srv://<db_username>:<db_password>@cluster0.ksm5cq7.mongodb.net/ ")
const userschema=new mongoose.Schema({
    username :{
        type:String,
        required:true,
        unique:true,
        minilength:3
    },
    email:{
        type:String,
        required:true,
        unique:true,
       
    },
    password:{
        type:String,
        required:true,
        minilength:6

    },
    createAt :{
        type:Date,
        required:true,
        Date:Date.now()

    }
    
})
}
let usermodel=mongoose.model('usere',userschema);



const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 500
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Assumes a 'User' model exists
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Optional: Add a pre-save hook to update `updatedAt` on every save
taskSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;





//hash

const JWT_SECRET = 'your_jwt_secret_key'; 
const SALT_ROUNDS = 10;
const TOKEN_EXPIRATION = '24h';

/**
 * Hashes a plain-text password using bcrypt.
 * @param {string} password - The plain-text password to hash.
 * @returns {Promise<string>} - The hashed password.
 */
async function hashPassword(password) {
    try {
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        return hashedPassword;
    } catch (error) {
        console.error('Error hashing password:', error);
        throw new Error('Failed to hash password');
    }
}

/**
 * Compares a plain-text password with a hashed password.
 * @param {string} password - The plain-text password.
 * @param {string} hashedPassword - The hashed password to compare against.
 * @returns {Promise<boolean>} - True if passwords match, false otherwise.
 */
async function comparePassword(password, hashedPassword) {
    try {
        const isMatch = await bcrypt.compare(password, hashedPassword);
        return isMatch;
    } catch (error) {
        console.error('Error comparing password:', error);
        throw new Error('Failed to compare password');
    }
}

/**
 * Generates a JSON Web Token (JWT).
 * @param {object} payload - The data to include in the token.
 * @returns {string} - The generated JWT token.
 */
function generateToken(payload) {
    try {
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
        return token;
    } catch (error) {
        console.error('Error generating token:', error);
        throw new Error('Failed to generate token');
    }
}

/**
 * Verifies and decodes a JSON Web Token (JWT).
 * @param {string} token - The JWT token to verify.
 * @returns {object} - The decoded payload if the token is valid.
 * @throws {Error} - If the token is invalid or expired.
 */
function verifyToken(token) {
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        return decoded;
    } catch (error) {
        console.error('Error verifying token:', error);
        if (error.name === 'TokenExpiredError') {
            throw new Error('Token expired');
        }
        throw new Error('Invalid token');
    }
}

module.exports = {
    hashPassword,
    comparePassword,
    generateToken,
    verifyToken,
};
console.log('db connected successfully');




