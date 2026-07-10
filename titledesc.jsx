import react from 'react'

function TitleDesc({updated, setUpdated }) {
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            let titleThing = e.target.title.value;
            let descThing = e.target.desc.value;
            setUpdated([...updated, { title: titleThing, desc: descThing }]);
        }}
        >
        <input type="text" name="title" placeholder="Add todo" />
        <input type="text" name="desc" placeholder="Add description" />
        <button type="submit">Submit</button>
        </form>
    );
}

export default TitleDesc;
