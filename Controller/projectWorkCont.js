const Model = require('../model/projectModel');

exports.createProjectWork = async (req, res) => {

    try {

        console.log(req.body);

        const result = await Model.createProjectWork(req.body);

        res.status(201).json({
            success: true,
            message: 'Project Work Added',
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

exports.getAllProjectWork = async (req, res) => {

    try {

        const result = await Model.getAllProjectWork();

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