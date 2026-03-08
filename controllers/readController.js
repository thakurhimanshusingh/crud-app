import StudentModel from "../models/StudentSchema.js"




const readController = async(req,res)=>{
    try {
        const records = await StudentModel.find({})
        if(records){
            res.render('read',{'records':records})
        }else{
             res.render('read.ejs')
        }

       
    } catch (error) {
        console.log(error.massage)
    }
}


export {readController}