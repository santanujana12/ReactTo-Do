import React, { useEffect, useState } from 'react';
import "./styles.css";


function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 10);
}


function ShowTodo({ eachTodo, handleStartTimer, handlePauseTimer, handleResetTimer, handleDeleteToDo }) {
  const { text, id, triggerTimer, elapsedTime } = eachTodo;
  const [time, setTime] = useState(elapsedTime ?? 0);

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const pad = (num) => String(num).padStart(2, "0");
    return `${pad(minutes)}:${pad(seconds)}`;
  };


  useEffect(() => {
    let interval = null;
    if (eachTodo.triggerTimer) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (elapsedTime === 0) {
      setTime(elapsedTime)
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [triggerTimer, elapsedTime])


  return (
    <li data-testid="todo-item" className="todo-item">
      <span className="todo-text">{text}</span>
      <div className="timer">{formatTime()}</div>
      <div className="button-group">
        {!triggerTimer ? <button className="timer-button start" onClick={() => handleStartTimer(id)}>Start</button>
          : <button className="timer-button pause" onClick={() => handlePauseTimer(id, time)}>Pause</button>}
        <button className="timer-button reset" onClick={() => handleResetTimer(id)}>Reset</button>
        <button className="delete-button" onClick={() => handleDeleteToDo(id)}>Delete</button>
      </div>
    </li>
  )
}


function TodoWithTimeout() {
  // Add your state variables here
  const [todoText, setTodoText] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Add your helper functions here (formatTime, handleAddTodo, etc.)
  const handleAddTodo = () => {
    if (todoText.trim() === "") {
      return;
    }
    const todo_id = generateId();
    const newTodo = {
      id: todo_id,
      triggerTimer: false,
      text: todoText.trim(),
      elapsedTime: 0

    }
    setTodoList(prev => [...prev, newTodo]);
    setTodoText("");
  }

  const handleStartTimer = (todoId) => {
    setTodoList((prev) => {
      return prev.map(eachTodo => {
        if (eachTodo.id === todoId) {
          return { ...eachTodo, triggerTimer: true };
        } else {
          return eachTodo;
        }
      })
    })
  }

  const handlePauseTimer = (todoId, time) => {
    setTodoList((prev) => {
      return prev.map(eachTodo => {
        if (eachTodo.id === todoId) {
          return { ...eachTodo, triggerTimer: false, elapsedTime: time };
        } else {
          return eachTodo;
        }
      })
    })
  }

  const handleResetTimer = (todoId) => {
    setTodoList((prev) => {
      return prev.map(eachTodo => {
        if (eachTodo.id === todoId) {
          return { ...eachTodo, triggerTimer: false, elapsedTime: 0 };
        } else {
          return eachTodo;
        }
      })
    })
  }

  const handleDeleteToDo = (todoId) => {
    const todoFilter = todoList.filter((eachTodo) => eachTodo.id !== todoId);
    setTodoList(todoFilter);
  };


  return (
    <div className="todo-container">
      <h2>Todo with Timer</h2>
      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          data-testid="todo-input"
          placeholder="Enter todo"
          // Add your value and onChange handlers
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
        />
        <button
          className="add-button"
          data-testid="add-button"
          // Add your onClick handler
          onClick={handleAddTodo}
        >
          Add
        </button>
      </div>
      <ul className="todo-list">
        {/* Map through your todos here */}
        {todoList.map((eachTodo) => {
          return (
            <ShowTodo eachTodo={eachTodo} key={eachTodo.id} handleStartTimer={handleStartTimer} handlePauseTimer={handlePauseTimer} handleResetTimer={handleResetTimer} handleDeleteToDo={handleDeleteToDo} />
          )
        })
        }
      </ul>
    </div>
  );
}

export default TodoWithTimeout;
