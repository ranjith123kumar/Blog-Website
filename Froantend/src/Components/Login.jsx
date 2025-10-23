import { Link } from "react-router";
import Productservices from "./Services";

const Login = ()=> {

    const initialstate ={email:"",password:""};
        const[form,setform]=useState(initialstate);
    
        const handlechange =(e)=>{
            setform({...form, [e.target.name]: e.target.value});
        };
    
        const handlesubmit = async (e)=>{
            e.preventDefault();
            try {
                const data = await Productservices.login(form);
                console.log(data);
                alert("Login succesfull")
            } catch (error) {
                console.error("Login failed",error);
            }
        };

    return (
    <div >
            <h1>Login</h1>
            <form onSubmit={handlesubmit}>
                <div>
                    <label htmlFor="Email">Email</label>
                    <input onChange={handlechange} value={form.email} className="border p-2" required type="email" name="email"/>
                </div>
                <div>
                    <label >Password</label>
                    <input onChange={handlechange} value={form.password} className="border p-2" type="password" name="password"/>
                </div>
                <div>
                    <button type="submit">Login</button>
                    <Link to={"/"}>Signup</Link>
                </div>
            </form>
        </div>
    )
};

export default Login;