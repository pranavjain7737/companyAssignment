const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({

  title:{
    type:String,
    required:true
  },

  fields:[
    {
      label:String,
      type:String,
      required:Boolean,
      options:[String]
    }
  ]

},
{
  timestamps:true
});

module.exports = mongoose.model("Form", formSchema);