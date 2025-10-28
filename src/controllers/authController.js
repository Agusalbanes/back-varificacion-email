import { validateUserService } from "../services/userService.js"

// Controller para login (antes estaba en userController)
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await validateUserService(email, password);
        res.status(200).json(result);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
}

// Controller para register (nuevo)
export const register = async (req, res) => {
    try {
        const response = await createUserService(req.body);
        res.status(201).json(response);
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message
        });
    }
}