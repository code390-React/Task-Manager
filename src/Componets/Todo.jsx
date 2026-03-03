import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Todo() {
  const [user, setUser] = useState([]);
  const [editid, Seteditid] = useState(null);
  const [editText, SeteditText] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/user")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, );  

  function deletedata(id) {
    axios
      .delete(`http://localhost:3000/user/${id}`)
      .then(() => {
        alert("Successfully deleted");
        setUser(prevArr => prevArr.filter(item => item.id !== id));
      })
      .catch(err => console.log(err));
  }

  const startEdit = (user) => {
    Seteditid(user.id);
    SeteditText(user.name);
  };

  return (
    <div className="todo-container">
      <ul className="todo-list">
        {user.map((u) => (
          <li key={u.id}>
            <span>{u.name}</span>
            <button onClick={() => deletedata(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}