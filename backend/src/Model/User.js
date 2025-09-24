const mongoose = require('mongoose');

 const UserScema = new mongoose.Schema
 ({
      username:{
         type : String,
         required : true,
         unique: true,
         trim: true,
         lowercase: true
      },
       email:{
         type: String,
         required: true,
          unique: true,
          trim: true,
          lowercase: true

       }
       ,
        name:{
            type: String,
            required: true,

        },
        phone:{
             type: Number,
             required: true,
             minlenght:10,
             maxlenght:15,

        }
        ,
        password:{
             type:String ,
              minlenght:8,
              required: true
        }
        ,
        profileImage:{
             type:String,
             default:""
        },
        role:{
             type:String,
             enum:["user", "admin"],
             default:"user"
        },
        bio:{
             type:String,
             maxlenght:200,
             default:""
        },
        Follwers:[
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        following:[
            {
                 type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        posts:[
            {
               type: mongoose.Schema.Types.ObjectId,
                ref: "Post"  
            }
        ],
        isVerified: {
      type: Boolean,
      default: false, // blue tick later
    },
    createdAt: {
      type: Date,
      default: Date.now,
    }

 }
)
module.exports = mongoose.model("User", UserScema);