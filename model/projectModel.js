const db = require('../Databases/db');

module.exports.createProjectWork = async (data) => {

    const sql = `
        INSERT INTO project_work
        (project_name, emp_names, work_date, priority)
        VALUES (?, ?, ?, ?)
    `;

    const values = [
        data.project_Name,
        JSON.stringify(data.emp_Names),
        data.work_Date,
        data.priority
    ];

    const [result] = await db.query(sql, values);

    return result;
};

exports.getAllProjectWork = async (req, res) => {
    try {

        const result = await projectModel.getAllProjectWork();

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};



