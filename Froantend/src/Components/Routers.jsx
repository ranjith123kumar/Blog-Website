import { Route, Routes } from "react-router"
import Navbar from "./Navbar";
import Createproduct from "./Create";
import Getproduct from "./Get";
import Updateproduct from "./Update";
import CRUD from "./CRUD";


const Routers = ()=> {
    return(
        <Routes>
            <Route path="/" element={<CRUD/>}/>
            {/* <Route path="/..." element={<Navbar/>}/>>
            <Route path="/get"element={<Getproduct/>}/>
            <Route path="/create" element={<Createproduct/>}/
            <Route path="/Update/:id"element={<Updateproduct/>}/> */}
        </Routes>
    )
};

export default Routers;