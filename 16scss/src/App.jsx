import { useState } from 'react'

import './App.scss';

function App() {
    const [count, setCount] = useState(0)

    return (
        <>
            <section>
                <ul>
                    <li>list01</li>
                    <li>list02</li>
                </ul>
                <p>scss</p>
            </section>

        </>
    )
}

export default App
