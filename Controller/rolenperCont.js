const Model = require ('../model/rolenper')


exports.getallRole = async (req, res) => {
    console.log("1.Controller hit");

    try {
        console.log("2.Before DB");

        const roles = await Model.getallRole();

        console.log("3.After DB", roles);

        if (!roles || roles.length === 0) {
            return res.status(404).json({
                message: "NO ROLE FOUND"
            });
        }

        return res.status(200).json(roles);

    } catch (error) {
        console.error("4. Error:", error);
        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};

exports.saveRoles = async (req, res) => {
    console.log(" Save API Hit");

    try {
        const roles = req.body;

        console.log("Incoming Data:", roles);

        if (!roles || roles.length === 0) {
            return res.status(400).json({
                message: "No data received"
            });
        }

        await Model.saveRoles(roles);

        return res.status(200).json({
            message: "Roles saved successfully"
        });

    } catch (error) {
        console.error("Error saving roles:", error);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

// exports.saveNet = async (req, res) => {
//     console.log("Save API Hit");

//     try {
//         const nets = req.body;
//         console.log("Incoming Data:", nets);

//         if (!nets || nets.length === 0) {
//             return res.status(400).json({
//                 message: "No data received"
//             });
//         }
//         await Model.saveNetwork(nets);

//         return res.status(200).json({
//             message: "Network saved successfully"
//         });
//     } catch (error) {
//         console.error("Error saving Networks:", error);
//         return res.status(500).json({
//             message: "Internal Server Error"
//         });
//     }
// }


// Stored Procedure

exports.saveNetworks = async (req, res) => {
            res.send("Working");
    try {
        const data = req.body;

        await Model.saveNetworks(data);

        res.status(200).json({
            message: "Data inserted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: "Error",
            error: err.message
        });
    }
};




