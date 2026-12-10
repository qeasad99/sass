import { useState } from "react";
import Sub from "./com/Sub";
import './App.css'

function App() {
    const [name, setName] = useState("리액트")

    return (
        <>
            <p>안녕하세요.{name ? "리액트" : "mbc"}입니다</p>
            {/* <button onClick={() => { setName("mbc") }}>클릭</button> */}
            <button onClick={() => { setName(!name) }}>클릭</button>
            <Sub />




        </>
    )
}

export default App;
