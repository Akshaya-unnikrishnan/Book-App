import apiService from "../api/apiService";

//registerAPI : called by auth component when register button clicked
export const registerAPI=async(userData)=>{
    return await apiService("POST",'/register',userData)//here the path (url) that given should be same as in route.js in Routes ie., here /register
}
//loginAPI : called by auth component when login button clicked
export const loginAPI=async(userData)=>{
    return await apiService("POST",'/login',userData)//here the path (url) that given should be same as in route.js in Routes ie., here /login
}
//googleLoginAPI : called by auth component when googlelogin button clicked
export const googleLoginAPI=async(userData)=>{
    return await apiService("POST",'/google-login',userData)//here the path (url) that given should be same as in route.js in Routes ie., here /google-login
}
//updateUserAPI : called by edit component when update button clicked
export const updateUserAPI=async(userId,userData)=>{
    return await apiService("PUT",`/edit-user/${userId}`,userData)//here the path (url) that given should be same as in route.js in Routes ie., here /edit-user/:id s here insted of :id we pass id as userId using backtick method
}
//addBookAPI : called by uploadBook component when upload button clicked
export const addBookAPI=async(bookDetails)=>{
    return await apiService("POST",`/books`,bookDetails)//here the path (url) that given should be same as in route.js in Routes ie., here /books  header already mentioned in axiosInstance
}
//homeBooksAPI : called by home component when component loaded
export const homeBooksAPI=async()=>{ //no arguments bcz the method is get
    return await apiService("GET",`/home-books`,{})//here the path (url) that given should be same as in route.js in Routes ie., here /home-books  same as mentioned in route.js
}
//booksPageAPI : called by books component when component loaded
export const booksPageAPI=async(searchKey)=>{ //no arguments bcz the method is get
    return await apiService("GET",`/all-books?search=${searchKey}`,{})//here the path (url) that given should be same as in route.js in Routes ie., here /all-books  same as mentioned in route.js
}//here ? is for querring - path parameter
// getUserBooksAPI called by booksstatus comp when comp loads

export const getUserBooksAPI=async()=>{
    return await apiService("GET",`/user-books`,{}) //path here should be same as in route in backend
}
// getUserPurchaseBooksAPI called by purchaseBook comp when comp loads
export const getUserPurchaseBooksAPI=async()=>{
    return await apiService("GET",`/bought-books`,{}) //path here should be same as in route in backend
}
//removeBooksAPI = called by bookstatus component when dlelete button clicked
export const removeBooksAPI=async(bookId)=>{
    return await apiService("DELETE",`/books/${bookId}`,{})
}


// viewBookAPI : called by view component when a book is selected
export const viewBookAPI=async(bookId)=>{
    return await apiService("GET",`/books/${bookId}`,{}) //here the path (url) that given should be same as in route.js in backend
}

//updateAdminAPI : called by edit component when update button clicked
export const updateAdminAPI=async(adminId,adminData)=>{
    return await apiService("PUT",`/profile/${adminId}`,adminData)//here the path (url) that given should be same as in route.js in Routes 
}

////getAllBooksAPI:called by admin resources component when user clicks comp loaded

export const getAllBooksAPI=async()=>{
    return await apiService("GET",`/books-list`,{})
}

////getAllUsersAPI:called by admin resources component when user clicks comp loaded
export const getAllUsersAPI=async()=>{
    return await apiService("GET",`/users-list`,{})
}
////updateStatusAPI:called by admin resources component when approved button clicked
export const updateStatusAPI=async(id)=>{
    return await apiService("PUT",`/status/${id}`,{})
}
////buyBookAPI:called by view component when buy button clicked
export const buyBookAPI=async(id)=>{
    return await apiService("PUT",`/books/${id}/buy`,{})
}
//generateBookAPI:called by upload component when title typed
export const generateBookAPI=async(title)=>{
    return await apiService("POST",`/books-ai`,{title})
}

