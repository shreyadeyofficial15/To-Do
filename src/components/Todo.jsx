import { useEffect, useState } from "react";
import "./todo.css";
import { Todoform } from "./Todoform";
import { Todolist } from "./Todolist";
import { Tododate } from "./Tododate";

const todoKey = "reactTodo";
export const Todo = () => {
    const [task, setTask] = useState(()=>{
        const rawTodos = localStorage.getItem(todoKey);
        if(!rawTodos) return [];
        return JSON.parse(rawTodos)
    });
     useEffect(() => {
        localStorage.setItem(todoKey, JSON.stringify(task));
    }, [task]);



    const handleFormSubmit = (inputValue) => {
        const {id, content,checked} = inputValue;

        //to check if the input field is empty or not
        if (!content) return;

        //to check if the data is already existing or not 
        //if (task.includes(inputValue)) return;

        const ifTodoContentMatched = task.find(
            (curTask) => curTask.content === content
        );
        if(ifTodoContentMatched) return;

        setTask((prevTask) => [...prevTask, {id, content, checked}

        ]);

       
        



    };
    //todo handleDeleteTodo
    const handleDeleteTodo = (value) => {
        const updatedTask = task.filter((curTask) => curTask.content !== value);
        setTask(updatedTask);
    };


    //todo handleDeleteTodoData 
    const handleClearButton = () => {
        setTask([]);
    }

    //todo handleCheckedTodoData
    const handleCheckedTodo = (content) => {
        const updatedTask = task.map((curTask) => {
            if(curTask.content === content){
                return{...curTask, checked: !curTask.checked};
            }
            else{
                return curTask;
            }
        })
        setTask(updatedTask);

    }

    return (
        <section className="todo-container">
            <header>
                <h1>TODO LIST</h1>
                <Tododate />
            </header>
            <Todoform onAddTodo={handleFormSubmit} />
            <section className="mylist">
                <ul>
                    {task.map((curTask, index) => {
                        return (
                            <Todolist
                                key={curTask.id}
                                data={curTask.content}
                                checked={curTask.checked}
                                onHandleDeleteTodo={handleDeleteTodo}
                                onHandleCheckedTodo = {handleCheckedTodo}
                            />
                        );
                    })}
                </ul>
            </section>
            <section>
                <button className="clear-btn" onClick={handleClearButton}>Clear All</button>
            </section>
        </section>
    );
}