const e = require('express');
const db = require('../Databases/db');

module.exports.createAdditionChr = async (data) => {

    const sql = `CALL create_additionchr(?, ?, ?, ?, ?, ?)`;

const values = [
    data.addition_name,
    data.amount_type,
    data.amount,
    data.effective_date_from,
    data.effective_end_date,
    data.transaction_type
    ];
    
    const [result] = await db.query(sql, values);

    return result;
};


exports.getAllAdditionChr = async (req, res) => {

    try {

         const sql = `CALL sp_get_all_addition_chr()`;

         const [result] = await db.query(sql);

         return result[0];

    }
    catch (error) {
        console.error(error);
        throw error;
    } 
};

exports.updateAdditionChr = async (id, data) => {

    try {       
        const sql = `CALL update_addition_chr(?, ?, ?, ?, ?, ?)`;

        const values = [
          
            data.addition_name,
            data.amount_type,
            data.amount,
            data.effective_date_from,
            data.effective_end_date,
            data.transaction_type,
            
        ];

        const [result] = await db.query(sql, values);

        return result;
    } catch (error) {
        console.error(error);
        throw error;
    }

};


exports.deleteAdditionChr = async (id) => {

    try {       
          
        const sql = `CALL delete_addition_chr(?)`;

        const [result] = await db.query(sql, [id]);

        return result;
    } catch (error) {
        console.error(error);
        throw error;
    }
};      



