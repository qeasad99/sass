
import { usestate } from "react";
import './App.css'
import { useState } from "react";

function App() {

    const [login, setLogin] = useState(false)
    const [id, setId] = useState("");
    const logout = () => {
        setLogin(false);
        setId("");
    }
    const hLogin = () => {
        setLogin(true);
    }

    return (
        <>
            <h2>로그인 실습</h2>
            {login ? (
                <div>
                    <span>안녕하세요. {id}님 환영합니다</span>
                    <button className={login ? "active" : ""} onClick={logout}>로그아웃</button>
                </div >
            ) : (
                <div>
                    <input value={id} placeholder="아이디를 입력" onChange={(e) => { setId(e.target.value) }}></input>
                    <button className={login ? "active" : ""} onClick={hLogin}>로그인</button>
                </div>
            )
            }

        </>
    );


}


export default App
