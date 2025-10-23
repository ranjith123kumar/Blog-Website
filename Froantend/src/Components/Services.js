import axios from "axios"



const getlocalstorageitem = (key) => {
  const data = localStorage.getItem(key);
  return JSON.parse(data);
};

const getautharization = () => {
  const token = getlocalstorageitem("token");
  return { headers: {Authorization: `Bearer ${token}`}};
};

const Productservice ={
    async create (data){
        const response = await axios.post(" http://localhost:4040/user",data);
        return response.data;
    },
    async get (){
        const response = await axios.get(" http://localhost:4040/user");
        return response.data;
    },
    async delete (id){
        const response = await axios.delete(" http://localhost:4040/user",id);
        return response.data;
    },
    async update (id,data){
        const response = await axios.put(`http://localhost:4040/user/?id${id}`,data);
        return response.data;
    },
    async getbyid(){
        const response = await axios.get(`http://localhost:4040/user/${id}`);
        return response.data;
    },

    async login (data){
        const response = await axios.post("http://localhost:4040/auth/login",data);
        return response.data;
    },
     async signup (data){
        const response = await axios.post("http://localhost:4040/auth/signup",data);
        return response.data;
    },
    
}

export default Productservice;