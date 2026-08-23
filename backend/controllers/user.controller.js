import httpStatus from "http-status";
import { User } from "../models/user.model.js";
import bcrypt, {hash} from "bcrypt";
import crypto from "crypto";

const login = async(req, res)=> {
 const {username, password} = req.body;
 if(!username || !password){
    return res.status(400).json({message: "please provide"})
 }

    try{
         const user = await User.findOne({username});
         if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message:"user not found"});
         }

          let isPasswordCorrect = await bcrypt.compare(password, user.password)

         if(isPasswordCorrect){
            let token = crypto.randomBytes(20).toString("hex");

            user.token = token;
            await user.save();
            
            // Set httpOnly cookie for automatic login
            res.cookie("token", token, { 
               httpOnly: true, 
               secure: process.env.NODE_ENV === "production", 
               sameSite: "lax",
               maxAge: 7 * 24 * 60 * 60 * 1000 // 1 week
            });

            return res.status(httpStatus.OK).json({
               token: token,
               user: { id: user._id, name: user.name, username: user.username, condition: user.condition }
            })
         }else{
            return res.status(httpStatus.UNAUTHORIZED).json({message: "invalid user or password"})
         }


    }catch(e){

     return res.status(500).json({ message: `something went wrong ${e}`})
    }
} 


const register = async(req, res) =>{
  const { name, username, password } = req.body;
  
  try{

    const existingUser = await User.findOne({ username });
         if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "user already exists"});

         }



         const hashedPassword = await bcrypt.hash(password, 10);

         const newUser = new User({
            name: name,
            username: username,
            password: hashedPassword
         });

         await newUser.save();

         res.status(httpStatus.CREATED).json({ message: "user registered " })

  }catch(e){
         res.json({message: `something went wrong ${e}`})

  }
}

const verifyToken = async (req, res) => {
   const token = req.cookies.token;
   if (!token) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "No token provided" });
   }

   try {
      const user = await User.findOne({ token });
      if (!user) {
         // Clear invalid cookie
         res.clearCookie('token');
         return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token" });
      }

      // Return user data (excluding password/token)
      return res.status(httpStatus.OK).json({
         user: { id: user._id, name: user.name, username: user.username, condition: user.condition }
      });
   } catch (e) {
      return res.status(500).json({ message: `Something went wrong ${e}` });
   }
}

const logout = (req, res) => {
   res.clearCookie('token');
   return res.status(httpStatus.OK).json({ message: "Logged out successfully" });
}

const updateCondition = async (req, res) => {
   const token = req.cookies.token;
   const { condition } = req.body;

   if (!token) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "No token provided" });
   }

   try {
      const user = await User.findOne({ token });
      if (!user) {
         return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid token" });
      }

      user.condition = condition;
      await user.save();

      return res.status(httpStatus.OK).json({
         message: "Condition updated successfully",
         user: { id: user._id, name: user.name, username: user.username, condition: user.condition }
      });
   } catch (e) {
      return res.status(500).json({ message: `Something went wrong ${e}` });
   }
}

export { login, register, verifyToken, logout, updateCondition }