// controllers/userController.js - CORREGIDO
import { createUserService, deleteUserService, getUsersService, updateUserService, validateUserService } from "../services/userService.js"

// OPCIÓN 1: Agregar next como parámetro
export const createUser = async (req, res, next) => {
    try {
        const response = await createUserService(req.body)
        res.status(201).json(response)
    } catch (error) {
        next(error)
    }
}

// Obtener todos los usuarios
export const getUsers = async (req, res, next) => {
    try {
        const users = await getUsersService()
        res.status(200).json(users)
    } catch (error) {
        next(error)
    }
}

// Borrar el usuario
export const deleteUser = async (req, res, next) => {
    try {
        const userId = req.params.id
        const result = await deleteUserService(userId)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

// Actualizamos usuario
export const updateUser = async (req, res, next) => {
    try {
        const userId = req.params.id
        const updatedUser = await updateUserService(userId, req.body)
        res.status(201).json(updatedUser)
    } catch (error) {
        next(error)
    }
}

// Autenticar/validar al usuario
export const validate = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await validateUserService(email, password)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}