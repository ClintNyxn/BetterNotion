import { createRoot } from "react-dom/client";
import Line from "./line.jsx"


function Main() {
    const [state, dispatch] = useReducer(first, second, third) 

    
    return (
        <table className="h-full w-screen">
            <Line />
        </table>
    ) 
}

createRoot(document.querySelector('#root')).render(<Main />)