function Profile(props) {
    return (
        <div>
            <p>이름:{props.name}</p>
            <p>위치:{props.place}</p>
            <p>전화번호:{props.number}</p>
        </div>

    )
}
export default Profile;