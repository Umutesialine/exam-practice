import axios from 'axios';

const Api = axios.create({

    baseURL:"http://localhost:3000/api",
    headers:{
        "Content-Type":"application/json"
    }
});

export const login = async(data) =>{
    try{
     const response = await Api.post('/auth/login',data);
    return response.data;
    }
    catch(error){
    return error.response?.data || {message:"error occured when logging"};
    }
    
}

