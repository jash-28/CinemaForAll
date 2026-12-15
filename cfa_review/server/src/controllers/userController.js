import User from "../models/User.js";
export const getMyProfile=async(req,res,next)=>{try{const user=await User.findById(req.user.id);if(!user)return res.status(404).json({success:false,message:"User not found."});res.json({success:true,user:{id:user._id,name:user.name,email:user.email,role:user.role}});}catch(e){next(e);}};
