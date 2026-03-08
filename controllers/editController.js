
import StudentModel from "../models/StudentSchema.js"
const editController = async(req,res)=>{
    try {
        console.log(req.params.id)
        const record =  await StudentModel.findById(req.params.id)
        console.log(record)
        res.render('edit',{'record':record})
    } catch (error) {
        console.log(error.massage)
    }
}


// update : post request
const updateController = async(req,res)=>{
    try {
        const {name,city,email,contact}  = req.body;
        await StudentModel.findByIdAndUpdate(req.params.id,{name:name, city:city, email:email, contact:contact})
        res.redirect('/read')
    } catch (error) {
        console.log(error.massage)
    }
}
//delete 
const deleteController =async(req,res )=>{
    try {
        const deleterecord= await StudentModel.findByIdAndDelete(req.params.id)
        if (deleterecord) {
            res.redirect('/read')
        } else {
            res.redirect('/')
        }
    } catch (error) {
        console.log(error.massage)
    }
}



export {editController,updateController,deleteController};