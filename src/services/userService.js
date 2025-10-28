// services/userService.js
import { SECRET } from "../../config.js";
import User from "../models/userModel.js"
import { findUserByIdAndCheck } from "../utils/userHelpers.js";
import { sendVerificationEmail } from "../services/emailService.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'

// Generar token de verificación
const generateVerificationToken = () => {
    return crypto.randomBytes(32).toString('hex');
}

export const createUserService = async (userData) => {
    const userExists = await User.findOne({ email: userData.email });
    if (userExists) {
        const error = new Error("User with this email already exists")
        error.status = 400;
        throw error
    }

    // Generar token de verificación
    const verificationToken = generateVerificationToken();
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 horas

    const newUser = new User({
        ...userData,
        isVerified: false,
        verificationToken,
        verificationTokenExpires
    });

    await newUser.save()

    // Enviar email de verificación
    const emailSent = await sendVerificationEmail(userData.email, verificationToken);
    
    if (!emailSent) {
        console.warn('⚠️ Usuario creado pero email no enviado:', userData.email);
    }

    return { 
        message: "User created. Please check your email to verify your account.",
        emailSent 
    }
}

export const getUsersService = async () => {
    const users = await User.find()
    if (users.length === 0) {
        const error = new Error("There are no users")
        error.statusCode = 404
        throw error
    }

    return users
}

export const deleteUserService = async (userId) => {
    await findUserByIdAndCheck(userId)
    await User.findByIdAndDelete(userId)
    return { message: "User deleted succesfully" }
};

export const updateUserService = async (userId, updateData) => {
    await findUserByIdAndCheck(userId)
    if (updateData.password) {
        updateData.password = bcrypt.hashSync(updateData.password, 10);
    }
    const updatedUser = await User.findByIdAndUpdate({ _id: userId }, updateData, { new: true });
    if (!updatedUser) {
        const error = new Error("Failed to update user")
        error.statusCode = 500
        throw error
    }
    return updatedUser;
}

// Servicio para verificar email
export const verifyEmailService = async (verificationToken) => {
    const user = await User.findOne({ 
        verificationToken,
        verificationTokenExpires: { $gt: new Date() }
    });

    if (!user) {
        const error = new Error("Invalid or expired verification token")
        error.statusCode = 400
        throw error
    }

    user.isVerified = true;
    user.verificationToken = null;
    user.verificationTokenExpires = null;
    await user.save();

    return { message: "Email verified successfully" }
}

export const validateUserService = async (email, password) => {
    if (!(email && password)) {
        const error = new Error("There's a missing field");
        error.statusCode = 400;
        throw error;
    }
    
    const userFound = await User.findOne({ email })

    if (!userFound) {
        const error = new Error("User or password are incorrect")
        error.statusCode = 400;
        throw error;
    }

    // VERIFICAR SI EL EMAIL ESTÁ CONFIRMADO
    if (!userFound.isVerified) {
        const error = new Error("Please verify your email before logging in")
        error.statusCode = 401;
        throw error;
    }

    const isPasswordValid = bcrypt.compareSync(password, userFound.password);
    if (!isPasswordValid) {
        const error = new Error("User or password are incorrect")
        error.statusCode = 400;
        throw error;
    }

    const payload = {
        userId: userFound._id,
        userEmail: userFound.email,
        role: userFound.role,
    }

    const token = jwt.sign(payload, SECRET, { expiresIn: "1h" })

    return { 
        message: "Logged in", 
        token,
        role: userFound.role, 
        user:{
            id: userFound._id,
            name: userFound.name,
            lastName: userFound.lastName,
            email: userFound.email,
        }
    }
}