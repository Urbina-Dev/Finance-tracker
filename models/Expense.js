import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
    {
        description: {
            type:String,
            required: true,
        },
        amount:{
            type: Number,
            required:true,
            min:0.01
        },
        category:{
            type:String,
            enum:["general", "food", "transport", "home"],
            default: "general"
        }
    }
)

expenseSchema.set("toJSON", {
    virtuals:true,
    versionKey:false,
    transform:(_doc, ret)=>{
        delete ret._id
    }
})

const Expense = mongoose.model("Expense", expenseSchema)
export default Expense