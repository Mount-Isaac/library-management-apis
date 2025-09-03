export const errorObject = (message, status_code) =>{
    const error = new Error(message)
    error.status = status_code
    return error
}