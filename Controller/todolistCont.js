const Model = require('../model/todolist');

//  GET ALL DATA

exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await Model.getAllTasks();
        if (!tasks || tasks.length === 0) {
            return res.status(404).json({
                message: "No tasks found."
            });
        }
        return res.status(200).json(tasks);
    } catch (error) {
        console.log("error", error);
        console.error("Error fetching tasks: ", error);
        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
    
}
/// Only ID
exports.getTaskById = async (req, res) => {
    const id = req.params.id
    console.log("id", id);
    
    try {
        const tasks = await Model.getTaskById(id);
        if (!tasks) {
            return res.status(404).json({
                message: "Tasks not found!"
            });
        }
        return res.status(200).json(tasks);
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }

}

// ADD TASKS

exports.addTask = async (req, res) => {

    try {
        const addData = req.body;

        const newTask = await Model.addTask(addData);
        console.log("addTask", newTask);

        return res.status(201).json({
            success: true,
            message: "Created a new Tasks Successfully",
            data: newTask
        })
    } catch (error) {
        console.error("Database Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!"
        });
    }
}


// UPDATE tO-dO- list

exports.updatetask = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Model.updatetask(id, req.body);
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "No record updated."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Tasks updated successfully"
        });
    } catch (error) {
        console.error("UPDATE ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!"
        });
    }

}

// DELETE

exports.deleteTask = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                message: "Task id is reqired!"
            });
        }
        const result = await Model.deleteTask(id);
        if (result.affectRows === 0) {
            return res
                .status(404)
                .json({
                    message: "Tasks not exists or deleted already!"
                });
        }
        return res
            .status(200)
            .json({
                message: "Tasks removed successfully."
            });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
