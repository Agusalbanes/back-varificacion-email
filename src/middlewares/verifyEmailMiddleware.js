import userModel from "../models/userModel.js"

export const requireEmailVerification = async (req, res, next) => {
    try {
        // Solo aplicar a rutas de login
        if (req.path === '/login' && req.method === 'POST') {
            const { email } = req.body
            
            if (email) {
                const user = await userModel.findOne({ email })
                if (user && !user.isVerified) {
                    return res.status(403).json({
                        message: "Email no verificado. Por favor verifica tu cuenta antes de iniciar sesión.",
                        requiresVerification: true
                    })
                }
            }
        }
        next()
    } catch (error) {
        console.error('Error en middleware de verificación:', error)
        next()
    }
}