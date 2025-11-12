import PropTypes from "prop-types";

function List(props){

    // Pokémon type
    const style_type = {
        rock: { backgroundColor: "#ba6" },
        ground: { backgroundColor: "#db5" }
    }

    // List of objects
    const category = props.category;
    const itemList = props.items;

    const listItems = itemList.map(item => {
        if (item.name === "Type") {
            return (
                <p key={item.id}>
                <hr></hr>
                <div className="list-container">
                
                    <div className="list-name">{item.name}</div>
                    <div className="list-text-2">{item.text}
                        <p style={style_type.rock} className="type-icon">Rock</p>
                        <p style={style_type.ground} className="type-icon">Ground</p>
                    </div>
                </div>
            </p>);
        }

    return (
        <p key={item.id}>
        <hr></hr>
        <div className="list-container">
        
            <div className="list-name">{item.name}</div>
            <div className="list-text">{item.text}</div>

        </div>
        </p>);
    });

    return(
        <div className="list">
            <h2>{category}</h2>
            <ul>{listItems}</ul>
        </div>
    );
}
List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number, 
        name: PropTypes.string, 
        text: PropTypes.string}))
}

List.defaultProps = {
    category: "Category",
    items: [],
}

export default List