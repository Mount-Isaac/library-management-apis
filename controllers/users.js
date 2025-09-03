import { User } from "../models/models.js";
import { errorObject } from "../utils/helpers.js";
import bcrypt from 'bcrypt'
import jsonwebtoken from 'jsonwebtoken'


const JWT_SECRET_KEY = process.env.SECRET_KEY || "thisIs@SecretKeyDontUseItinProduction#23424"


export const registerUser = async(req, res, next) => {
    try{
        const data = req.body
        data['password'] = await bcrypt.hash(data.password, 10)
        const user = await User.create(data)
        return res.status(201).json({
            id: user.id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName
        })
    }catch(err){
        if (err.message.toLowerCase() == "validation error"){
            return next(errorObject("User exists!", 400))
        }
        return next(errorObject(err.message, 400))
    }
}


export const loginUser = async(req, res, next) => {
    try{
        const {username, password } = req.body
        const user = await User.findOne({ where: { username }})

        const valid = await bcrypt.compare(password, user.password)
        if(!valid){
            return next(errorObject("Incorrect login credentials", 400))
        }

        const token = jsonwebtoken.sign(
            { username, password }, 
            JWT_SECRET_KEY, 
            { expiresIn: '1h'}
        )
        return res.status(200).json({
            token: token
        })
    }catch(err){
        if (err.message.toLowerCase() == "validation error"){
            return next(errorObject("User exists!", 400))
        }
        return next(errorObject(err.message, 400))
    }
}