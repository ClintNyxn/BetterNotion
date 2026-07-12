import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";

import Input from "./tiny components/input.jsx";
import TitleDesc from "./titledesc.jsx";

function Main() {
  const todoArr = [
    { title: "first", desc: "banana" },
    { title: "second", desc: "banana" },
    { title: "third", desc: "banana" }
  ];

  const [updated, setUpdated] = useState([...todoArr]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tog, setTog] = useState(false);
  const [editKey, setEditkey] = useState(null);

  function del(key) {
    setUpdated(updated.filter((item, index) => index !== key));
  }

  function edit(key) {
    setTog(!tog);
    setEditkey(key)

    setTitle(updated[key].title);
    setDesc(updated[key].desc);
  }
  let filteredList = []
  filteredList = updated.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
  
  return (
    <div className="m-2">

    <div className="flex justify-between items-center">
      <TitleDesc updated={updated} setUpdated={setUpdated} title={title} desc={desc} setTitle={setTitle} setDesc={setDesc} tog={tog} setTog={setTog} editkey={editKey}/>

      <Input type="text" name="search" placeholder="search" value={search} onChange={(e) => { setSearch(e.target.value); }} />
    </div>
      <ul className="p-2 bg-gray-200 rounded-md"> 
      {filteredList.length == 0 && <p>No match found</p> }
      {filteredList.map((item, index) => ( <li className="bg-gray-300 p-2 m-2 rounded-md flex justify-between items-center" key={index}>
        <div>
          <h4 className="text-lg font-semibold ">{item.title}</h4> <p>{item.desc}</p> 
        </div>
        <div>
          <button className="px-2 py-1 bg-red-500 rounded-md mx-1" onClick={() => {del(index)}} > Delete </button>
          <button className="px-2 py-1 bg-yellow-500 rounded-md mx-1" onClick={() => {edit(index)}} > Edit </button> </div> </li>))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
