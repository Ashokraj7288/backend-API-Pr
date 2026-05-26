const Model = require('../model/admin');

// GET ALL DATA
exports.getAllAdmin = async (req, res) => {

    try {
        const admin = await Model.getAllAdmin();
        if (!admin || admin.length === 0) {
            return res.status(404).json({
                message: "No admins found."
            });
        }

        return res.status(200).json(admin);
    } catch (error) {
        console.log("error", error);
        console.error("Error fetching admins: ", error);
        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};



// Only ID
exports.getAdminById = async (req, res) => {
    const id = req.params.id
    console.log("id", id);
    try {

        const admin = await Model.getAdminById(id);

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found!"
            });
        }

        return res.status(200).json(admin);

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }

}

/// ADD ADMIN 
exports.addAdmin = async (req, res) => {

    try {
        const addData = req.body;

        const newAdmin = await Model.addAdmin(addData);

        console.log("addadmin", newAdmin);

        return res.status(201).json({
            success: true,
            message: "Created a new Admin Successfully",
            data: newAdmin
        });

    } catch (error) {
        console.error("Database Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!"
        });
    }
};


// UPDATE  ADMIN

exports.updateAdmin = async (req, res) => {
    try {
        const id = req.params.id;

        console.log("PARAM ID:", id);
        console.log("BODY:", req.body);

        const result = await Model.updateAdmin(id, req.body);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "No record updated."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Admin updated successfully."
        });

    } catch (error) {
        console.error("UPDATE ERROR:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!"
        });
    }
};



// DELECT ADMIN

exports.deleteAdmin = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                message: "Admin id is required!"
            });
        }
        const result = await Model.deleteAdmin(id);
        if (result.affectedRows === 0) {
            return res
                .status(404)
                .json({
                    message: "Admin not exists or deleted already!"
                });
    }
    return res
        .status(200)
        .json({
            message: "Admin removed successfully."
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
    };



