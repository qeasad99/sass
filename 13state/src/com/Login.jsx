import {
    useState
} from "react";

function Login() {
    const [success, setsuccess] = useState(true);
    return (

        <>
            <h2>{success ? "환영합니다" : "로그아웃"}</h2>
            <button className={success ? "push" : ""} onClick={() => { setsuccess(!success) }}>{success ? "로그아웃" : "로그인"}</button>
        </>
    )
}
export default Login;