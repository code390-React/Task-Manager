import React, { useState } from "react";
import "./Nav.css"
import axios from "axios";


export default function Demo(){
    const[user,Setuser] = useState({
        name:""
    });

    const handleChange=(e)=>{
        Setuser({
            ...user,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        
        if(!user.name){
            alert("Please Input at input Feild");
        }else{

            axios.post("http://localhost:3000/user",user)
        .then(()=>{
            alert("suucessfully inserted");
            Setuser({
                name:""
            });
        });
        }
    }

    return(
        <div className="todo-container">
        <h2>📝 To-Do List</h2>

        <div className="todo-input">
            <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="Add a new task"/>
            <button onClick={handleSubmit}>Add</button>

        </div>

        
    </div>
    )
}