const Model = require('../model/productMo');

const {
    request
} = require(`../model/projectModel`);

exports.getAllProductRound = async (req, res) => {

    try {
        const result = await Model.getAllProductRound();
        res.status(200).json({
            message: 'Product Round Retrieved Successfully',
            data: result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server Error'
        });
    }
}

// create product round

exports. createProductRound = async (req, res) => {
    try {
        const data = req.body;
        const result = await Model.createProductRound(data);
        res.status(201).json({
            success: true,
            message: 'Product Round Created Successfully',  
            data: result
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({      
            success: false,
            message: 'Server Error'
        });
    }   
};


