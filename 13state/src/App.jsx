import { useState } from "react";
import Login from "./com/Login";
import './App.css'

function App() {

    const [good, setgood] = useState(true)
    return (
        <>
            <h1>좋아요 기능</h1>
            <p>{good ? "좋아요를 눌렀습니다" : "좋아요를 누르세요"}</p>
            <button className={good ? "active" : ""} onClick={() => { setgood(!good) }}>
                {good ? "좋아요 취소" : "좋아요"}
            </button>
            <Login />


        </>

    )
}

export default App
