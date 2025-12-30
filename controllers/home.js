import Student from "../models/studentSchema.js"

const home =async(req,res)=>{
    try {
        const record=await Student.find({});
        res.render('index',{record});
        
    } catch (error) {
        console.log(error.message);
        
    }

   

}

const student_new_record =async(req,res)=>{
    try {
       res.render('student_new_record');
        
    } catch (error) {
        console.log(error.message);
    }
}



const student =async(req,res)=>{
    try {
        // console.log(req.body);
        const record=await Student({
            name:req.body.name,
            email:req.body.email,
            city:req.body.city,
            contact:req.body.contact
        });
        if(record){
            await record.save();
            console.log("record added");
            res.redirect('/');
        }
        else{
            console.log("record naot added");
            res.redirect('/new_record');
        }
        
    } catch (error) {
        console.log(error.message);
    }
}


const edit_student_record=async(req,res)=>{

    try {
        const record =await Student.findById(req.params.id);
        res.render('update_record',{record});
        
    } catch (error) {
        console.log(error.message);
    }

}



const update_record=async(req,res)=>{
    try {
       await Student.findByIdAndUpdate(req.params.id,req.body,{'new':true});
        res.redirect('/')
        
    } catch (error) {
        console.log(error.message);
    }
}


const delete_student=async (req,res)=>{
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');

        
    } catch (error) {
        console.log(error.message);
    }
}

const search_student=async(req,res)=>{
    try {
        const searQuery=req.body.search;
        const students= await Student.find({
            name:{$regex: searQuery , $options:'i'}
        });
        res.render('result',{students ,searQuery})
    } catch (error) {
        console.log(error.message);
    }
}
export {home,student_new_record,student,edit_student_record,update_record,delete_student,search_student};