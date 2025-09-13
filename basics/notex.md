🟢Props{
 used to dynamically give value 
 like in todo we give item ="whatever value" 
 then in todo-item.jsx we give props in fxn and fetching props.items whereever required
 so create one component and then dyanmically changing the required value and keeping other rest as same 
}


🟢Hooks
{
    {🔵Usestate Hooks 
        written like this as it give an array
        let [counter , setCounter ] = useState(some val)
        counter is variable which is updating and setcounter is function
            {
                

                    In JavaScript, if the counter variable is displayed in multiple places in the UI, we need to update the innerHTML of each element individually along with updating the counter variable itself.
                    In React, useState:
                        - Returns an array: the first element is the state variable, and the second is the function to update it.
                        - For example, [counter, setCounter].
                        - If we perform logic on counter but do not pass the new value to setCounter, the counter variable will update internally but won't reflect in the UI—it will only be visible in the console.
                        - To update the UI, we must pass the new value to setCounter, ensuring React re-renders the component wherever counter is displayed.

            }
        }

        {
            
        }
}