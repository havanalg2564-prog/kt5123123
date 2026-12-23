import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
    type:String,
    required:true,
    unuqoe:true,
    trim:true
    }, 
    slug: {
        type:String,
        default:""
    }
},{
timestamps: true
}
)    
export default mongoose.model("Category", categorySchema)

