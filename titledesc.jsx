import react from "react";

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
      <input type="text" name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add todo" />
      <input type="text" name="desc" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Add description" />
      <button type="submit"> {tog ? "Update" : "Submit"}</button>
    </form>
  );
}

export default TitleDesc;
