const mongoose = require('mongoose');
async function connection(){
    await mongoose.connect("mongodb+srv://<db_username>:<db_password>@cluster0.ksm5cq7.mongodb.net/ ")
}
const userschema=new mongoose.Schema({
    username :{
        type:String,
        required:true,
        unique:true,
        minilength:3
    },
    email:{
        type:String,
        required:true,
        unique:true,
       
    },
    password:{
        type:String,
        required:true,
        minilength:6

    },
    createAt :{
        type:Date,
        required:true,
        Date:Date.now()

    }
    
})

let usermodel=mongoose.model('usere',userschema);
 usermodel=mongoose.model('users',userschema);
const taskschema=new mongoose.Schema({

        title:{
            type:String,
            required:true,
            maxlength:100 
            },
        description:{ 
        type:String,
        maxlength:500 
          },
        status:{
            type:String,
            enum:['pending','in-progress','completed'], 
            default:'pending'
        },
        priority:{
        type:String,
        enum:['low','medium','high'],
         default:'medium'
        },
        userId:{ 
        type:'ObjectId',
        ref:'User',
        required:true
       },
        createdAt:{ 
        type:Date,
        default:Date.now 
       },
        updatedAt:{
             type:Date, 
             default:Date.now 
            }    
})
let taskmodel=mongoose.model('task',taskschema);
console.log("db connected success")