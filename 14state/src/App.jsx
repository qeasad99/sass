import { useState } from "react";
import './App.css'
import Name from "./com/Name";

function App() {
    const [login, setLogin] = useState(false)
    console.log(login);
    return (
        <>
            <h2>{login ? "환영합니다" : "로그인이 필요합니다"}</h2>
            <button className={login ? "active" : ""} onClick={() => { setLogin(!login) }}>
                {login ? "로그아웃" : "로그인"}
            </button>

            <Name />


        </>
    )
}

export default App
//값을 바꿔주는건 setLogin
//버튼 색상은 className={login ? "active":""}