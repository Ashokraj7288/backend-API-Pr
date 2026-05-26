const db = require('../Databases/db');

exports.getallRole = async () => {
    const sql = `
        SELECT id, name, permissions 
        FROM role_permissions
    `;

    const [results] = await db.query(sql);
    console.log("results",results);
    
    return results;
};




exports.saveRoles = async (roles) => {
    
    try {
        for (let role of roles) {

            const sql = `
                INSERT INTO role_permissions (name, permissions)
                VALUES (?, ?)
            `;

            await db.query(sql, [
                role.name,
                JSON.stringify(role.selectedPermissions)
            ]);
        }

    } catch (err) {
        console.error("DB Insert Error:", err);
        throw err;
    }
};


// exports.saveNetwork = async (nets) => {
//     try {
//         for (let net of nets) {
//             const sql = `
//                 INSERT INTO network(name, permissions)
//                 VALUES (?, ?)
//             `;

//             await db.query(sql, [
//                 net.name,
//                 JSON.stringify(net.selectedPermissions) 
//             ]);
//         }
//     } catch (err) {
//         console.error("DB Insert Error:", err);
//         throw err;
//     }
// };


exports.saveNetworks = async (nets) => {
    try {
        const sql = "CALL insertNetworks(?)";
        const [result] = await db.query(sql, [JSON.stringify(nets)]);
        return result;
    } catch (err) {
        throw err;
    }
};



