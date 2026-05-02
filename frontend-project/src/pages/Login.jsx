
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {login} from '../api/api';


export default function  Login(){
const[form ,setForm] = useState({
    username:"",
    password:""
    
})

const navigate = useNavigate();

const handleChange = (e) =>{

    setForm({
        ...form,[e.target.name]:e.target.value
    })
}

const handleSubmit = async(e) =>{
    e.preventDefault();

    try{
        const response = await login(form);

        if(response.message === "User logged in successfully"){
            localStorage.setItem("user login", true);
            localStorage.setItem("username", response.username);
            navigate('/admin');
        } else {
            console.log(response.message);
        }

    } catch(error){
        console.log('error occurred', error);
    }
}

return(
    <>

    <form onSubmit={handleSubmit}>
        <input type="text" name='username' value={form.username} placeholder='username' onChange={handleChange}/>
        <input type='password' name='password' value={form.password} placeholder='password' onChange={handleChange}/>
        <button type='submit'>login</button>
    </form>
    </>
)

}