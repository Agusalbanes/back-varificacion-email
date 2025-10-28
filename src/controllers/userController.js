// controllers/userController.js
import { createUserService, deleteUserService, getUsersService, updateUserService } from "../services/userService.js"

export const createUser = async (req, res) => {
    try {
        const response = await createUserService(req.body);
        res.status(201).json(response);
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
}

// Obtener todos los usuarios
export const getUsers = async (req, res) => {
    try {
        const users = await getUsersService();
        res.status(200).json(users);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
}

// Borrar el usuario
export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const result = await deleteUserService(userId);
        res.status(200).json(result);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
}

// Actualizamos usuario
export const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const updatedUser = await updateUserService(userId, req.body);
        res.status(201).json(updatedUser);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
}

