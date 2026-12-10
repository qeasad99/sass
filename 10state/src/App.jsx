import { useState } from 'react'
import Num from "./com/Num"

import './App.css'

function App() {

    let num = 0;
    const add = () => {
        num++;
        console.log(num)
    }

    return (
        <>
            <p>숫자 : {num}</p>
            <button onClick={add}>클릭</button>

            <Num />
        </>
    )
}

export default App
