import { useState } from "react";
import Productservice from "./Services";
import { Link } from "react-router";

const Createproduct = ()=> {

  const initialstate ={
    title:"",slug:"",content:"",author:"",tag:"",image:""
  };
  const [form,setform]=useState(initialstate);

  const handlechange = (e)=> {
    setform({...form,[e.target.name]:e.target.value});
    console.log(handlechange);
  };
  const handlereset = ()=> {
    setform(initialstate);
  };
  const handlesubmit = async (e)=> {
    e.preventDefault();
    try { 
      const response = await Productservice.create(form);
      alert("Creating product succsfull...!");
      handlereset();
      console.log(response);
    } catch (error) {
      console.error("Error creating product".error);
    }
  };

  return (
    <div>
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold">Create Blog Post</h1>
        <form className="w-[20%]"  onReset={handlereset} onSubmit={handlesubmit}>
          <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="title">Title</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.title} required placeholder="Enter blog title" type="text" name="title"/>
          </div>
          <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="slug">Slug</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.slug} required placeholder="Enter blog slug" type="text" name="slug"/>
          </div>
          <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="content">Content</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.content} required placeholder="Enter blog content" type="text" name="content"/>
          </div>
           <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="author">Author</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.author} required placeholder="Enter blog author" type="text" name="author"/>
          </div>
           <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="tag">Tag</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.tag} required placeholder="Enter blog tag" type="text" name="tag"/>
          </div>
           <div className="flex flex-col my-2">
            <label className="font-bold" htmlFor="image">Image</label>
            <input className="border mb-2 px-2 py-1 " onChange={handlechange} value={form.image} required type="file" name="image"/>
          </div>
          <div className="mt-4 flex justify-around">
            <Link to={"/get"} className="bg-gray-400 p-3 w-[25%] text-center rounded-2xl hover:bg-gray-600">Back</Link>
            <button className="bg-red-400 p-3 w-[25%] rounded-2xl hover:bg-red-600" type="reset">Reset</button>
            <button className="bg-green-400 p-3 w-[25%] rounded-2xl hover:bg-green-600" type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
};

export default Createproduct;