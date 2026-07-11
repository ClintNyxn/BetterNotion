import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";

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

  return (
    <div>
      <input type="text" name="search" placeholder="search" value={search} onChange={(e) => { setSearch(e.target.value); }} ></input>

      <TitleDesc updated={updated} setUpdated={setUpdated} title={title} desc={desc} setTitle={setTitle} setDesc={setDesc} tog={tog} setTog={setTog} editkey={editKey}/>

      <ul className="list-disc m-4">
        {updated
          .filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
          .map((item, index) => (
            <li key={index}>
              <h4 className="text-lg font-semibold">{item.title}</h4>
              <p>{item.desc}</p>
              <button className="px-2 py-1 bg-red-500 rounded-md m-2" onClick={() => { del(index); }} > Delete </button>
              <button className="px-2 py-1 bg-yellow-500 rounded-md m-2" onClick={() => { edit(index); }} > Edit </button>
            </li>
          ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
