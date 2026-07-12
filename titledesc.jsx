import react from "react";
import Input from "./tiny components/input.jsx";

function TitleDesc({ updated, setUpdated, title, desc, editkey, setTitle, setDesc, tog, setTog, edit}) {

  return (
    <form onSubmit={(e) => {
        e.preventDefault();

        if (title != null && title != "" && desc != null && desc != "") {
          if (tog){
            tog ? setTog(!tog) : null;
            setUpdated(prev => prev.map((i,index) => index == editkey ? {title,desc}: i))
          }
          else{
            setUpdated([ ...updated, { title: e.target.title.value, desc: e.target.desc.value }, ]);
          }
          setTitle("");
          setDesc("");
        }
      }}
    >
      <Input type="text" name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add todo" />
      <Input type="text" name="desc" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Add description" />
      <button className="px-2 py-1 bg-gray-300 rounded-md" type="submit"> {tog ? "Update" : "Submit"}</button>
    </form>
  );
}

export default TitleDesc;
