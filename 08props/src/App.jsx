
import './App.css'
import Product from "./com/Product";

function App() {


    return (
        <div>
            <h2>추천상품</h2>
            <div className='list'>
                <Product name="포근한 양털 후리스" img="img/01.jpg" price="39,000원" des=" 부드러운 양털 소재로 따뜻하게 착용하는 겨울 아우터" />
                <Product name="캐시미어 머플러" img="img/02.jpg" price="45,000원" des="고급스러운 소재와 포근한 착용감의 겨울 필수 아이템" />
                <Product name="기모 후드 집업" img="img/03.jpg" price="32,000원" des=" 도톰한 기모 안감으로 보온성을 높인 데일리 후드" />
                <Product name="니트 터치 장갑" img="img/04.jpg" price="18,000원" des=" 부드러운 양털 소재로 따뜻하게 착용하는 겨울 아스마트폰 터치가 가능한 따뜻하고 실용적인 겨울 장갑" /></div>

        </div>
    )
}

export default App
