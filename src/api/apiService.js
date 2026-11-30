import axiosInstance from "./axiosInstance";    
//here in this project we use headers bcz its default is application/json so we need to mention headers so we mention irt here bcz here we  need to upload image for profile books etc
const apiService=async(httpMethod,url,reqBody,reqHeader)=>{
    const reqConfig={
        method:httpMethod,
        url,
        data:reqBody,
        headers:reqHeader
    }
    try{
        const response=await axiosInstance(reqConfig)
        return response
    }catch(err){
        console.log(err);
        return err
        
    }
}
export default apiService