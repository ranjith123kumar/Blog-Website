import { useState } from "react";
import { Link } from "react-router";
import Productservices from "./Services";

    const Signup = ()=> {

    const initialstate ={username:"",email:"",password:""};
    const[form,setform]=useState(initialstate);

    const handlechange =(e)=>{
        setform({...form, [e.target.name]: e.target.value});
    };

    const handlesubmit = async (e)=>{
        e.preventDefault();
        try {
            const data = await Productservices.signup(form);
            console.log(data);
            alert("Signup succesfull")
        } catch (error) {
            console.error("Signup failed",error);
        }
    }



    return(
        <div >
            <h1 >Signup</h1>
            <form onSubmit={handlesubmit}>
                <div >
                    <label  htmlFor="username">Username</label>
                    <input value={form.username} onChange={handlechange}  required name="username" type="text"/>
                </div>
                <div >
                    <label htmlFor="Email">Email</label>
                    <input value={form.email} onChange={handlechange}  required type="email" name="email"/>
                </div>
                <div>
                    <label  htmlFor="Password">Password</label>
                    <input value={form.password} onChange={handlechange} required type="password" name="password"/>
                </div>
                <div >
                    <button type="submit">Register</button>
                    <Link to={"/login"} >Login</Link>
                    
                </div>
            </form>
        </div>
    )
};

export default Signup;