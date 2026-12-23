import mongoose from "mongoose";


const cafeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  ingredients: {
    type: String,
    required: true,
    trim: true,
  },
  steps: {
    type: String,
    required: true,
    trim: true,
  },
  cookingTime: {
    type: String,
    required: true,
  },
  menu: {
    type: String,
    required: true,
  },
  images: {
    type: Array,
  },
  Category:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Category",
    required: true
  }
});

export default mongoose.model("Cafe", cafeSchema);
