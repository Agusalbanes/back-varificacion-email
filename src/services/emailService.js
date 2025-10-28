// utils/emailService.js
import nodemailer from 'nodemailer'
import { EMAIL_USER, EMAIL_PASS, FRONTEND_URL } from '../../config.js'

// Configuración del transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: EMAIL_USER,
            pass: EMAIL_PASS
        }
    })
}

// Email de verificación
export const sendVerificationEmail = async (email, verificationToken) => {
    const transporter = createTransporter()
    
    const verificationUrl = `${FRONTEND_URL}/verify-email?token=${verificationToken}`
    
    const mailOptions = {
        from: `Ecommerce <${EMAIL_USER}>`,
        to: email,
        subject: 'Verifica tu cuenta - Ecommerce',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
                <div style="text-align: center; margin-bottom: 20px;">
                    <h2 style="color: #2563eb; margin: 0;">¡Bienvenido a nuestro Ecommerce!</h2>
                </div>
                
                <p style="color: #333; line-height: 1.6;">Hola,</p>
                
                <p style="color: #333; line-height: 1.6;">Gracias por registrarte en nuestro ecommerce. Para activar tu cuenta y comenzar a comprar, por favor verifica tu dirección de email haciendo click en el siguiente botón:</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${verificationUrl}" 
                       style="display: inline-block; padding: 14px 28px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                        Verificar Mi Cuenta
                    </a>
                </div>
                
                <p style="color: #666; font-size: 14px; line-height: 1.6;">Si el botón no funciona, copia y pega este enlace en tu navegador:</p>
                <p style="color: #2563eb; word-break: break-all; font-size: 14px; background: #f8fafc; padding: 10px; border-radius: 4px;">${verificationUrl}</p>
                
                <p style="color: #999; font-size: 12px; margin-top: 30px;">
                    ⏰ Este enlace expirará en 24 horas.<br>
                    ❓ Si tienes problemas, contáctanos respondiendo este email.
                </p>
                
                <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
                
                <p style="color: #999; font-size: 12px; text-align: center;">
                    Si no te registraste en nuestro sitio, por favor ignora este email.
                </p>
            </div>
        `
    }
    
    try {
        await transporter.sendMail(mailOptions)
        console.log('✅ Email de verificación enviado a:', email)
        return true
    } catch (error) {
        console.error('❌ Error enviando email:', error)
        return false
    }
}