import TodoItem from "./components/todo-item";
import Header from "./components/header";
import Button from "./components/button";

import "./style.css";
const App =() =>{
  return(
    <div className="container">
      <Header heading="Todo-List" />
      <TodoItem  item ="Eat"/>
      <TodoItem item ="Study"/>
      <TodoItem item ="Code"/>
      <TodoItem item ="Sleep"/>
      <Button />
      
    </div>
  )

}

export default App;
