const { registerUser, loginUser } = require("../services/authService");

const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// POST Register
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        if (!name.trim() || name.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid name"
            });
        }

        if (!isValidEmail(email.trim()) || email.trim().length > 254) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        if (
            password.length < 6 ||
            !password.trim() ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters and not exceed 72 bytes"
            });
        }

        const user = await registerUser(
            name.trim(),
            email.trim().toLowerCase(),
            password
        );

        res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: user
        });

    } catch (err) {
        next(err);
    }
};

// POST Login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        if (!isValidEmail(email.trim()) || email.trim().length > 254) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        const data = await loginUser(
            email.trim().toLowerCase(),
            password
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            data
        });

    } catch (err) {
        next(err);
    }
};

module.exports = { register, login };