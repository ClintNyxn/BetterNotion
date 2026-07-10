import React from "react";

const title = () => {
  return (
    <div>

      <section className="flex flex-col m-5 w-70">
        <input className="text-lg mb-5 p-1 bg-gray-300 rounded-md" type="text" placeholder="Title" />
        <textarea className="text-lg mb-5 p-1 bg-gray-300 rounded-md" type="bio" placeholder="Description" />
        <button className="py-1 bg-amber-200 rounded-md">Submit</button>
      </section>

      <section className="w-screen h-100 bg-gray-300 ">
        <ul className="m-5">
          <li>item 1</li>
          <li>item 2</li>
          <li>item 3</li>
          <li>item 4</li>
        </ul>
      </section>

    </div>
  );
};

export default title;
