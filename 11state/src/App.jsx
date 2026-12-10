import './App.css'
import { useState } from "react";

function App() {

    const [count, setCount] = useState(0)
    // console.log(count);

    return (
        <>
            <h1>숫자 세기</h1>
            <h2>{count}</h2>
            <button onClick={() => {
                // console.log("증가")
                setCount(count + 1);

            }}>증가</button>
            <button onClick={() => {
                setCount(count - 1);
            }}>감소</button>
            <button onClick={() => {
                setCount(0);
            }}>초기화</button>

        </>
    )
}

export default App
