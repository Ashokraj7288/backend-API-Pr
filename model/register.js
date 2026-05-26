const db = require('../Databases/db');


/// ------------ Login -----------------

exports.findByEmail = async (email) => {

    const sql = "SELECT * FROM register WHERE email = ?";

    const [rows] = await db.query(sql, [email]);

    return rows;
};


// ------------ Register a new user -----------------
exports.createUser = async (user) => {

    const sql = `
        INSERT INTO register
        (user_type, username, email, phone, password)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        user.user_type,
        user.username,
        user.email,
        user.phone,
        user.password
    ];

    const [result] = await db.query(sql, values);

    return result;
};