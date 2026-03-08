import StudentModel from "../models/StudentSchema.js";

const homecontroller = (req, res) => {
    res.render('index')
};

const createcontroller = async (req, res) => {
    // console.log(req.body)
    const record = await StudentModel({
        name: req.body.name,
        city: req.body.city,
        email: req.body.email,
        contact: req.body.contact,
    });
    if (record) {
        await record.save()
        console.log("Data Saved....")
    } else {
        console.log("Data not Saved...")
    }
    res.render('index')
}

export { homecontroller, createcontroller };