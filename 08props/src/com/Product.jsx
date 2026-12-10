function Product({ name, img, price, des }) {
    return (
        <div className="item">
            <h3> {name}</h3>
            <img src={img} alt="{name}"></img>
            <p> {price}</p>
            <p> {des}</p>
        </div>

    )
}
export default Product;