import React from "react";

const title = () => {
  return (
    <div>

      <section className="flex flex-col m-5 w-70">
        <input className="text-lg mb-5 p-1 bg-gray-300 rounded-md" type="text" placeholder="Title" />
        <textarea className="text-lg mb-5 p-1 bg-gray-300 rounded-md" type="bio" placeholder="Description" />
        <button className="py-1 bg-amber-200 rounded-md">Submit</button>
      </section>

      <section className="w-screen h-100 bg-gray-300">

      </section>

    </div>
  );
};

export default title;
