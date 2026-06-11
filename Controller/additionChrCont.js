const Model = require('../Model/additionChrModel');

// Get All Addition Charges
exports.getAllAdditionChr = async (req, res) => {

    try {   
        const result = await Model.getAllAdditionChr();
        res.status(200).json({
            success: true,
            data: result
        }); 
    } catch (error) {
        console.error(error);
        res.status(500).json({  
            success: false,
            message: 'Server Error'
        });
    }
};



// Create Addition Charge
exports.createAdditionChr = async (req, res) => {

    try {   

        console.log("BODY =", req.body);


        const result = await Model.createAdditionChr(req.body);
        res.status(201).json({
            success: true,
            message: 'Addition Charge Created Successfully',
            data: result
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};


// update addition charge
exports.updateAdditionChr = async (req, res) => {

    try {   
        const id = req.params.id;
        const data = req.body;      
        const result = await Model.updateAdditionChr(id, data);
        res.status(200).json({
            success: true,
            message: 'Addition Charge Updated Successfully',
            data: result
        });     
    } catch (error) {
        console.error(error);
        res.status(500).json({      
            success: false,
            message: 'Server Error'
        });
    }
    
};

// delete addition charge
exports.deleteAdditionChr = async (req, res) => {

    try {

        const {
            id
        } = req.params;

        const result = await Model.deleteAdditionChr(id);

        res.status(200).json({
            success: true,
            message: 'Addition Charge Deleted Successfully',
            data: result
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};








