import { createContext,useContext } from "react";

export const TodoContext = createContext({
    todos:[
        {
            id: 1,
            todo:"Todo msg",
            completed: false,

        }
    ],
    addTodo: (todo) =>{}, // function ka naam do yaha aur functionaliy app mai likhe denge
    updatedTodo : (id,todo) =>{},
    deleteTodo: (id)=>{},
    toggleComplete :(id) =>{}
})

//hook can directly use to use useContext(....)
export const useTodo = () =>{

    return(

         useContext(TodoContext)
    )
}


export const TodoProvider = TodoContext.Provider