const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "ashokrajjadhav7288@gmail.com",
        pass: "lcbk onvm kmxb zedt"
    }
});



const sendWelcomeEmail = async (to, username) => {
    console.log("sendWelcome");
    try {
        const loginLink = "http://localhost:4200/login"; 
        const mailOptions = {
            from: "ashokrajjadhav7288@gmail.com",
            to: to,
            subject: "Welcome to Our App - Account Created",
            text: `Hello ${username},

   Welcome! Your account has been successfully created.
   Now you can log in using your email and password.
    Login here: ${loginLink}

             Thank you!`
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent:", info.response);

    } catch (error) {
        console.error("Email error:", error);
    }
};


module.exports = { sendWelcomeEmail};