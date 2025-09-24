const express = require('express');
const User = require('../Model/User');

 
 exports.resgitation = async(req,res)=>{
    try {
        const {email, password, role} = req.body
         if(!email || !password || !role){
             return res.status(404).json({
                 message: " all  fileds are required and some filed is missing"
             })
         }
           const exitemail = await User.findOne({email});
            if(exitemail){
                  return res.status(405).json({message: 
                    " allready  exit mail id "
                  })
            }

            const  haspassword = await bcrypt.hash(password, 8);

             const user = new User({
                 email,
                 password : haspassword,
                 role
             })

              await user.save();
               return res.status(201).json({
                message: " resigratation suceesfully "
               })
    } catch (error) {
         console.error("resigtation is  failed ", message.error)
         return res.status(404).json({
            message: "resigtation failed"
         })
    }

 }