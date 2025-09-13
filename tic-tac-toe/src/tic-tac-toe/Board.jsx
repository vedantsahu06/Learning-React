import React, { useState } from "react";
import Square from "./Square";
import './App.css'
function Board (){
    const [state , setState ] = useState(Array(9).fill(null));
    const [isXturn , setXTurn] = useState(true)
    const [count,setCount] =useState(0);
    const resetplay = () => {
         const copyState = [...state]
         for(let i=0;i<9;i++){
            copyState[i] = null
            setState(copyState)
         }
         setXTurn(true)
         setCount(0);
         //or short form setStae(Array(9).fill(null));
    }
    
    const winnerhandle = ()=>{
        const winner = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ];

        for(let i of winner){
            const [a,b,c] = i;
            if( state[a]!= null && state[a]==state[b]  && state[a] ==state[c]){
                return state[a];              
            }           
        }
        
    }
    const win = winnerhandle();
    // console.log({win});
    
    const handleClick = (val) => {
        
        const copyState = [...state]
        if(copyState[val] === null){
        copyState[val] = isXturn ? "X" : "O"
        setState(copyState)
        setXTurn(!isXturn)}
        setCount(count+1)
        console.log({count})
        if(count=== 8 && win ===undefined){
            resetplay();
        }
    }
 

    
    return(      
    <>
       {win ? (<>
        <h2>{win} wins!</h2>
        <button onClick={()=> {resetplay()}}>Play again!</button>
        </>
       ): (<>
        
        <div className="board">
            {isXturn? (<h3 >Player X turn</h3>):(<h3>Player O turn</h3>)}
        <div className="board-row">
            <Square onClick={ () => {handleClick(0)}} className="board-sq" value= {state[0]}/>
            <Square onClick={ () => {handleClick(1)}}className="board-sq" value= {state[1]}/>
            <Square onClick={ () => {handleClick(2)}} className="board-sq" value= {state[2]}/>
        </div>
        <div className="board-row">
            <Square onClick={ () => {handleClick(3)}} className="board-sq" value= {state[3]}/>
            <Square onClick={ () => {handleClick(4)}} className="board-sq" value= {state[4]}/>
            <Square onClick={ () => {handleClick(5)}} className="board-sq" value= {state[5]}/>
        </div>
        <div className="board-row">
            <Square onClick={ () => {handleClick(6)}} className="board-sq" value= {state[6]}/>
            <Square onClick={ () => {handleClick(7)}} className="board-sq" value= {state[7]}/>
            <Square onClick={ () => {handleClick(8)}} className="board-sq" value= {state[8]}/>
         </div>
         <button onClick={()=> {resetplay()}}>reset</button>
         </div>
         </>
         )}
         </>
   
    );
}


export default Board;