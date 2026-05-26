const db = require('../Databases/db');


exports.getAllDiscount = async () => {
    try {

        const [rows] = await db.query(
            'CALL SP_discount_charges_InsertUpdata(?, ?, ?, ?, ?, ?, ?, ?)',
            [null, null, null, null, null, null, null, 'GET']
        );

        return rows[0];

    } catch (error) {
        console.error(error);
        throw error;
    }
};


exports.createDiscount = async (data) => {
    try {

        const sql = `
            CALL SP_discount_charges_InsertUpdata(
                ?, ?, ?, ?, ?, ?, ?, ?
            )
        `;

        const values = [
            null,
            data.discount_name,
            data.discount_type,
            data.amount,
            data.effective_date_from.split('T')[0],
            data.effective_end_date.split('T')[0],
            data.status,
            'INSERT'
        ];

        console.log(values);

        const [result] = await db.query(sql, values);

        return result;

    } catch (error) {
        console.error(error);
        throw error;
    }
};


exports.updatediscount = async (id, data) => {
    try {

        const sql = `
            CALL SP_discount_charges_InsertUpdata(
                ?, ?, ?, ?, ?, ?, ?, ?
            )
        `;

        const values = [
            id,
            data.discount_name,
            data.discount_type,
            data.amount,
            data.effective_date_from.split('T')[0],
            data.effective_end_date.split('T')[0],
            data.status,
            'UPDATE'
        ];

        console.log(values);

        const [result] = await db.query(sql, values);

        return result;

    } catch (error) {
        console.error(error);
        throw error;
    }
};



exports.deleteDiscount = async (id) => {
    try {

        const jsonData = JSON.stringify({
            id
        });

        const [rows] = await db.query(
            'CALL SP_discount_charges_Delete(?)',
            [jsonData]
        );

        return rows;

    } catch (error) {
        console.error(error);
        throw error;
    }
};





















































