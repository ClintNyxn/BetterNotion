import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./components/navbar.jsx";
import Title from "./components/title.jsx";

function Main() {
  return (
    <div className="bg-[#707793] w-[100vw] h-[100vh]">
      <Navbar />
      <Title />
    </div>
  );
}

createRoot(document.querySelector("#root")).render(<Main />);
