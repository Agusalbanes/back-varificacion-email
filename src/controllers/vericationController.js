// controllers/verificationController.js
import { verifyEmailService } from '../services/userService.js'

export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.query;
        
        if (!token) {
            return res.status(400).json({
                message: "Verification token is required"
            });
        }

        const result = await verifyEmailService(token);
        
        res.status(200).json(result);
        
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
}