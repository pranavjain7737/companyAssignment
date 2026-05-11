
const Response = require("../models/Response");

exports.submitResponse = async(req,res) => {

  try {

    const {formId, answers} = req.body;

    const response = await Response.create({
      formId,
      answers
    });

    res.status(201).json({
      success:true,
      message:"Response Submitted"
    });

  } catch (error) {

    res.status(500).json({
      message:"Server Error"
    });
  }
};

exports.getResponses = async(req,res) => {

  try {

    const responses = await Response.find({
      formId:req.params.formId
    });

    res.status(200).json(responses);

  } catch (error) {

    res.status(500).json({
      message:"Server Error"
    });
  }
};