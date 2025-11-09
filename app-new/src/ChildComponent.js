
const ChildComponent = (props) => {
    return(
        <div>
            <h2>My name is {props.name}</h2>
            <h3>Matric Number:{props.matric}</h3>
            <h4>Department:{props.dept}</h4>
        </div>
    )
}
export default ChildComponent