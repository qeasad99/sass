import { useState } from "react";
function Name() {
    const [name, setName] = useState("");
    // console.log(Name);
    return (
        <>
            <h2>이름입력하기</h2>
            <input placeholeder="이름입력"

                value={name}
                onChange={(e) => {
                    // console.log(e.target.value);
                    setName(e.target.value);
                }}


                onFocus={() => setName("")}

            >


            </input>
            <p>안녕하세요 {name}님</p>



        </>

    )
}
export default Name;