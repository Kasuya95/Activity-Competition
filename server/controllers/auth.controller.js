const db = require("../models/index");
const User = db.User;
const config = require("../config/auth.config");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cryto = require("crypto")
require("dotenv").config();
const  {sendVerificationEmail}  = require("../utils/email")

//register
const signUp = async (req,res)=>{
  const {email,password,type,name,school,phone} = req.body;
  try{
    //Check validation request
    if(!email || !password || !type || !name){
      return res.status(400).send({message:"please add data in fleid!!!"})
    }
    const allowedTypes = ["admin","teacher","judge"]
    if(!allowedTypes.includes(type)){
      return res.status(400).send({message:"Invalid user type.Must be Admin,teacher,judge"})
    }
    if(type === "teacher" && !school || !phone){
      return res.status(400).send({message:"school and required for teacher!"})
    }
    //check if user already exists
    const existingUser = await User.findOne({
      where:{
        email:email,
      }
    })
    if(existingUser){
      return res.status(400).send({message:"Email allready in use!"})
    }
    //create user object base on type
    const userData = {
      name : name,
      email : email,
      password :password,
      type: type,
      isVerified: false
    }
    if(type === 'teacher'){
      userData.school =school
      userData.phone
    }

    //create new user
    const user = await User.create(userData)
    
    //if user is a teacher ,create and sent verification
    if(type === "teacher"){
      try {
        const token = cryto.randomBytes(32).toString("hex")
        const verification = await db.VerificationToken.create({
          token,userId: user.id, expiredAt:new Date(Date.now() + 24*60*60*1000)
        })
        
        //TODO Send verification email
        await sendVerificationEmail(user.email,token,user.name);
        console.log("Verification email sent successfully!")
      } catch(error){
        console.error("Error sending verification email",error)
      }
    } 
    
    res.status(201).send({
      message: user.type === "teacher" ? "Registration successfully! Please check your email to verify your accoute":
      "User registred successfully!",
      user:{
        id: user.id,
        name: user.name,
        email: user.email,
        type: user.type,
        ...(user.type === "teacher" && { isVerified:user.isVerified})
      }
    })

  }catch(error){
    return res.status(500).send({message: error.message})
  }
}

const authController = {
  signUp,
};



module.exports = authController;
