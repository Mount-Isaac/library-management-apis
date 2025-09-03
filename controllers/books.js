import { Books } from "../models/models.js"
import { errorObject } from "../utils/helpers.js"


export const getAllBooks = async(req, res)=>{
    const books = await Books.findAll()
    res.status(200).json(books)
}


export const createBook = async(req, res, next)=>{
    try{
        const data = req.body

        if(!data){
            return next(errorObject("Invalid format. JSON expected", 400))
        }

        if (!data.title || !data.author){
            return next(errorObject("title and author are required fields", 400));
        }
        const title = data.title //title 
        const book_exists = await Books.findOne({ where: { title }})
        if (book_exists && book_exists.title == data.title){
            return next(errorObject("Record exists!", 409))
        }

        const book = await Books.create(data)
        res.status(201).json(book)
    }
    catch(error){
        error.status = 400;
        return next(error);
    }
}

export const getBookById = async(req, res, next)=>{
    try{
        const { id } = req.params
        const book = await Books.findOne({ where: { id }})

        if (!book){
            return next(errorObject("Book record does not exist!", 404))
        }        
        res.status(200).json(book)
    }
    catch(error){
        error.status = 400;
        return next(error);
    }
}



export const updateBookById = async(req, res, next)=>{
    try{
        const { title } = req.body
        const { id } = req.params
        const book = await Books.findOne({ where: { id }})

        if (!book){
            return next(errorObject("Book record does not exist!", 404))
        }
        
        // update book record 
        if (book.title === title){
            return res.status(200).json(book)
        }
        book.title = title
        await book.save()
        res.status(200).json(book)
    }
    catch(error){
        error.status = 400;
        return next(error);
    }
}



export const DeleteBookById = async(req, res, next)=>{
    try{
        const { id } = req.params
        const book = await Books.findOne({ where: { id }})

        if (!book){
            return next(errorObject("Book record does not exist!", 404))
        }
        book.destroy()        
        res.status(200).json({ message: "success"})
    }
    catch(error){
        error.status = 400;
        return next(error);
    }
}