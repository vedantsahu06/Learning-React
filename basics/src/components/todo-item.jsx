import React from "react";

const TodoItem = (props)=>{
    return(
        <li classname='items'>
            <span>
                <input type="checkbox"></input>
                <span className="item">{props.item} </span> 
            </span>
            {/* <p>...</p> */}
        </li>

    );

}

export default TodoItem