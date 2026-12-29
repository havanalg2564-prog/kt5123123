import mongoose from "mongoose";


const kidsItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  brand: {
    type: String,
    required: true,
    trim: true,
  },
  ageFrom: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  images: {
    type: Array,
  },
  Category:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Category",
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  }
});

export default mongoose.model("KidsItem", kidsItemSchema);
