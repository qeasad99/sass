import './App.css'
import Main from "./com/Main";
import Profile from "./com/Profile";

function App() {


    return (
        <>
            <Main title="리액트" page={300} />
            <h2>자기소개</h2>
            <Profile name="mbc" place="화곡" number="02-123-1234"></Profile >

        </>
    );
}

export default App
