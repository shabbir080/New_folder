import { VERIFICATION_EMAIL_TEMPLATE, WELCOME_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE } from "./emailTemplates.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

export const sendVerficationEmail = async(email, verificationToken) => {
    const recipient = [{email}]

    try {
        const response = await mailtrapClient.send({
           to:recipient,
           from: sender,
           subject:"Verification Email",
           html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
           category: "Email Verification",
        })

        console.log("Email sent successfully", response);  
    } catch (error) {
        console.error(`Error sending verification`, error);

		throw new Error(`Error sending verification email: ${error}`);
    }
     
}

export const sendWelcomeEmail = async(email, name) => {
    const recipient = [{email}]
    try {
        const response = await mailtrapClient.send({
           to:recipient,
           from: sender,    
           subject:"Welcome to Our Service",
            html:WELCOME_EMAIL_TEMPLATE.replace("{name}", name),
        });
    } catch (error) {
        console.error(`Error sending welcome email`, error);

        throw new Error(`Error sending welcome email: ${error}`);
        
    }
}

export const sendForgetPasswordEmail = async(email, resetToken) => {
    const recipient = [{email}];
    try {
        const response = await mailtrapClient.send({
           to:recipient,
           from: sender,
           subject:"Reset Your Password",
           html:PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetToken}", resetToken),
        });
    } catch (error) {
        console.error(`Error sending reset password email`, error); 
        throw new Error(`Error sending reset password email: ${error}`);
    }
}



