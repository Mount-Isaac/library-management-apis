import { errorObject } from "../utils/helpers.js"

export const validateRegiserUser = (req, res, next) => {
    try{
        const data = req.body
        if (!data){
            return next(errorObject("Invalid data type. JSON format expected"))
        }
        if (!data.username || !data.firstName || !data.lastName || !data.password){
            return next(errorObject("username, firstName, lastName, password are required fields", 400))
        }
        next()
    }catch(error){
        return next(errorObject(error.message, 400))
    }
}

export const validateLoginUser = (req, res, next) => {
    try{
        const data = req.body
        if (!data){
            return next(errorObject("Invalid data type. JSON format expected"))
        }
        if (!data.username || !data.password){
            return next(errorObject("username and password are required fields", 400))
        }
        next()
    }catch(error){
        return next(errorObject(error.message, 400))
    }
}

export const validateBookId = (req, res, next) => {
    try{
        const id = parseInt(req.params.id)
        if (!id){
            return next(errorObject("Pass book id as request param /:id", 400))
        }
        next()
    }catch(error){
        return next(errorObject(error.message, 400))
    }
}


export const validateBookTitle = (req, res, next) => {
    try{
        const data = req.body
        if (!data){
            return next(errorObject("Invalid data format. JSON format expected!", 400))

        }
        const { title } = data
        if (!title){
            return next(errorObject("Pass the book title to update as JSON object", 400))
        }
        next()
    }catch(error){
        return next(errorObject(error.message, 400))
    }
}