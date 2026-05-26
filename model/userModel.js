const db = require('../Databases/db');

exports.getAllUsers = async () => {
    const [rows] = await db.query("SELECT * FROM user_info");
    return rows;
};


exports.getUserById = (id, callback) => {
    db.query("SELECT * FROM user_info WHERE id = ?", [id], callback);
};
 

exports.createUser = (userData, callback) => {

    const sql = `INSERT INTO user_info 
    (firstName, lastName, userName, email, phone, city, state, zip, image_path)
    VALUES (?,?,?,?,?,?,?,?,?)`;

    const values = [
        userData.firstName,
        userData.lastName,
        userData.userName,
        userData.email,
        userData.phone,
        userData.city,
        userData.state,
        userData.zip,
        userData.image_path
    ];
    

    db.query(sql, values, callback);
};

exports.updateUser = (id, data, callback) => {
    db.query("UPDATE user_info SET ? WHERE id = ?", [data, id], callback);
};

exports.deleteUser = (id, callback) => {
    db.query("DELETE FROM user_info WHERE id = ?", [id], callback);
};


  
