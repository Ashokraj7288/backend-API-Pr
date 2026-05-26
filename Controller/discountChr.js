const Model = require('../model/discountChrModel');

exports.getAllDiscount = async (req, res) => {
     try {
         const result = await Model.getAllDiscount();
         res.status(200).json({
             data: result
         })
     } catch (error) {
        console.error(error);
                 res.status(500).json({  
                    success: false,
                   message: 'Server Error'
                 });
     }
}


exports.createDiscount = async (req, res) => {
    try {

        console.log("BODY =", req.body);

        const result = await Model.createDiscount(req.body);

        res.status(201).json({
            success: true,
            message: 'Discount Created Successfully',
            data: result
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        });
    }
};


exports.updateDiscount = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const result = await Model.updatediscount(id, data);
        res.status(200).json({
            success: true,
            message: 'Discount Updated Successfully',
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


exports.deleteDiscount = async (req, res) => {

    try {

        const {
            id
        } = req.params;

        const result = await Model.deleteDiscount(id);

        res.status(200).json({
            success: true,
            message: 'Discount Deleted Successfully',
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












