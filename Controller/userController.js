const Model = require('../model/userModel');


exports.getUsers = async (req, res) => {
    try {
          const users = await Model.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};


// exports.getUsers = (req, res) => {
//     console.log("getUsers+++",getUser);
//     Model.getAllUsers((err, result) => {
//         console.log("get ALl ",getAllUsers);
//         if (err) return res.status(500).json(err);
//         res.json(result);
//     });
// };

exports.getUser = (req, res) => {
    const id = req.params.id;
     Model.getUserById(id, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
};

exports.addUser = (req, res) => {
    console.log("body", req.body);
    console.log("file:", req.file);
    const imagePath = req.file ? 'uploads/' + req.file.filename : null;
    const userData = {
        firstName: req.body?.firstName,
        lastName: req.body?.lastName,
        userName: req.body?.userName,
        email: req.body?.email,
        phone: req.body?.phone,
        city: req.body?.city,
        state: req.body?.state,
        zip: req.body?.zip,
        image_path: imagePath
    };

    Model.createUser(userData, (err, result) => {
        console.log(' DB INSERT SUCCESS');
        
        if (err) return res.status(500).json(err);

        res.json({
            message: "User Created"
        });
    });
};


exports.updateUser = (req, res) => {
    const id = req.params.id;
    Model.updateUser(id, req.body, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({
            message: "User Updated Successfully"
        });
    });
};

exports.deleteUser = (req, res) => {
        const id = req.params.id;
        Model.deleteUser(id, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({
            message: "User Deleted"
        });
    });
};
