import { createRoot } from "react-dom/client";
import { useState } from "react";
import TitleDesc from "./titledesc.jsx";


function Main() {
  const todoArr = [{ title: "eat", desc: "banana", }];
  
  const [updated, setUpdated] = useState([...todoArr]);
  const [search, setSearch] = useState('')

  return (
    <div>
      <input type='text' name='search' placeholder="Search" value={search} onChange={(e) => {setSearch(e.target.value)}}></input>

      <TitleDesc updated={updated} setUpdated={setUpdated} />

      {updated
        .filter((i) => i.title.toLowerCase().includes(search.toLowerCase()))
        .map((item) => (<div> <h3>{item.title}</h3> <p>{item.desc}</p> </div>))}
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<Main />);
