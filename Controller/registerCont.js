const Model = require('../model/register');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const { sendWelcomeEmail } = require('../utils/mailer');




// REGISTER 
// const SECRET_KEY = "mysecretkey";

exports.register = async (req, res) => {
    try {
        console.log("body", req.body);

        const {
            username,
            email,
            password,
            phone,
            user_type
        } = req.body;

        const existingUser = await Model.findByEmail(email);

        if (existingUser.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await Model.createUser({
            username,
            email,
            phone,
            password: hashedPassword,
            user_type
        });

        const token = jwt.sign({
                id: result.id,
                email: email,
                user_type: user_type
            },
            // SECRET_KEY, {
            //     expiresIn: "1h"
            // }
        );

        sendWelcomeEmail(email, username)
            .catch(err => console.log("MAIL ERROR", err));

        sendSMS(phone, username)
            .catch(err => console.log("SMS ERROR", err));

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.error("ERROR ===>", error);
        res.status(500).json({
            message: "Server error"
        });
    }
};


////  LOGIN

exports.login = async (req, res) => {
    try {

        const {
            email,
            password
        } = req.body;

        const result = await Model.findByEmail(email);

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        ///// CREATE JWT TOKEN
        const token = jwt.sign({
                id: user.id,
                email: user.email,
                user_type: user.user_type
            },
            // SECRET_KEY, {
            //     expiresIn: "1h"
            // }
        );

        res.json({
            message: "Login successful",
            token: token,
            user: {
                id: user.id,
                email: user.email,
                username: user.username
            }
        });

    } catch (error) {

        console.error(error);
        res.status(500).json({
            message: "Server error"
        });

    }
};
  






















