const db = require('../Databases/db');


exports.getAdminById = async (id) => {

    const sql = `
        SELECT
            id,
            firstName,
            lastName,
            email,
            phone,
            role
        FROM admin
        WHERE id = ?
    `;

    const [rows] = await db.query(sql, [id]);

    return rows[0];
};

exports.getAdminById = async (id) => {
    const sql = `
        SELECT
            id,
            firstName,
            lastName,
            email,
            phone,
            role
        FROM admin
        WHERE id = ?
    `;
    
    const [rows] = await db.query(sql, [id]);
    return rows;
};


exports.addAdmin = async (Data) => {
    const sql = `
        INSERT INTO admin (firstName, lastName, email, phone, role)
        VALUES (?,?,?,?,?)
    `;
   
    const insertAdmin = [
        Data.firstName,
        Data.lastName,
        Data.email,
        Data.phone,
        Data.role
    ];

    const result = await db.query(sql, insertAdmin);

    return result;
}
    
exports.updateAdmin = async (id, updateData) => {
    const sql = `
        UPDATE admin 
        SET firstName = ?,
            lastName = ?,
            email = ?,
            phone = ?,
            role = ?
        WHERE id = ?
    `;

    const values = [
        updateData.firstName,
        updateData.lastName,
        updateData.email,
        updateData.phone,
        updateData.role,
        id
    ];

    const [result] = await db.query(sql, values);

    return result;
};



exports.deleteAdmin = async (id) => {
    const sql = `DELETE FROM admin WHERE id = ?`;

 const [result] = await db.query(sql, [id]); 

    return result;
};





