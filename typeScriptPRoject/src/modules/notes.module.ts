import mongoose  from "mongoose";


export const notesSchema=new mongoose.Schema({
    title:{
        type:String
    },
    content:{
        type:String
    }
})

const notesModel=mongoose.model("notesModel",notesSchema)

export default notesModel