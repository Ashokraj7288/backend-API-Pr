const e= require('express');
const db = require('../Databases/db');

module.exports.getAllProductRound = async () => {
    try {
        const sql = `
        SELECT 
          product_id,
          product_name,
          product_price,
          discount_id,
          final_price,
          category_name,
          status
        FROM products
      `;

        const [rows] = await db.query(sql);

        return rows;

    } catch (error) {
        throw error;
    }
};


module.exports.createProductRound = async (data) => {
    try {
        const sql = `
        INSERT INTO products(product_name, product_price, discount_id, final_price, status, category_name)
        VALUES (?, ?, ?, ?, ?, ?)
      `;    
        const values = [data.product_name, data.product_price, data.discount_id, data.final_price, data.status, data.category_name];
        const [result] = await db.query(sql, values);
        return { id: result.insertId, ...data };
    } catch (error) {
        throw error;
    }   
};




































