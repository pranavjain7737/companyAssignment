
const Form = require("../models/Form");

exports.createForm = async(req,res) => {

  try {

    const {title, fields} = req.body;

    const form = await Form.create({
      title,
      fields
    });

    res.status(201).json({
      success:true,
      message:"Form Created",
      form
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:"Server Error"
    });
  }
};

exports.getForms = async(req,res) => {

  try {

    const forms = await Form.find().sort({
      createdAt:-1
    });

    res.status(200).json(forms);

  } catch (error) {

    res.status(500).json({
      message:"Server Error"
    });
  }
};

exports.getSingleForm = async(req,res) => {

  try {

    const form = await Form.findById(
      req.params.id
    );

    res.status(200).json(form);

  } catch (error) {

    res.status(500).json({
      message:"Server Error"
    });
  }
};

exports.deleteForm = async(req,res) => {

  try {

    await Form.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success:true,
      message:"Form Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message:"Server Error"
    });
  }
};