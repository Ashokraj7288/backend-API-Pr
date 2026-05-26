const db = require('../Databases/db');


exports.getAllTasks = async () => {
    const sql = `
   SELECT
   id,
   title,
   due_date,
   created_at
   FROM tasks
    `;

     const [result] = await db.query(sql);
    return result;
}

// only ID

exports.getTaskById = async (id) => {
    const sql = `
    SELECT 
    id,
    title,
    due_date,
    created_at
    FROM tasks
    WHERE id = ?
    `;

    const [rows] = await db.query(sql,[id]);
    return rows;
}

// ADD TASK
exports.addTask = async (data) => {

    const formattedDate = new Date(data.due_date)
      .toISOString()
        .slice(0, 19)
         .replace("T", " ");

          const sql = `
        INSERT INTO tasks(title, due_date)
        VALUES (?,?)
    `;
const values = [
        data.title,
        formattedDate
    ];

    const [result] = await db.query(sql, values);

    return result;
}


// UPDATE TASKS
exports.updatetask = async (id, updateData) => {
    const formattedDate = new Date(updateData.due_date)
        .toISOString()
        .slice(0, 19)
        .replace("T", " ");

    const sql = `
    UPDATE tasks 
    SET title = ?,
        due_date = ?
    WHERE id = ?
`;

    const values = [
        updateData.title,
        formattedDate,
        id
    ];

    const [result] = await db.query(sql, values);

    return result;
}

// DELETE TASKS

exports.deleteTask = async (id) => {
    const sql = `DELETE FROM tasks WHERE id = ?`;

    const [result] = await db.query(sql, [id]);

    return result;
}





