import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ success:false, message:"Name, email and password are required." });
    if (password.length < 8) return res.status(400).json({ success:false, message:"Password must be at least 8 characters." });
    const normalizedEmail=email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ success:false, message:"An account with this email already exists." });
    const user=await User.create({ name:name.trim(), email:normalizedEmail, password:await bcrypt.hash(password,12) });
    return res.status(201).json({ success:true, message:"Registration successful.", token:generateToken(user._id), user:publicUser(user) });
  } catch(e) { if(e.code===11000) return res.status(409).json({success:false,message:"Email already registered."}); next(e); }
};
export const login = async (req,res,next) => {
  try { const {email,password}=req.body; if(!email || !password) return res.status(400).json({success:false,message:"Email and password are required."});
    const user=await User.findOne({email:email.trim().toLowerCase()}).select("+password");
    if(!user || !(await bcrypt.compare(password,user.password))) return res.status(401).json({success:false,message:"Invalid email or password."});
    return res.json({success:true,message:"Login successful.",token:generateToken(user._id),user:publicUser(user)});
  } catch(e){next(e);} };
export const getMe = async (req,res,next)=>{ try { const user=await User.findById(req.user.id); if(!user) return res.status(404).json({success:false,message:"User not found."}); res.json({success:true,user:publicUser(user)}); } catch(e){next(e);} };
