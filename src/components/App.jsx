import { useState } from "react";
import Header from "./Header";
import TaskList from "./TaskList";
import Footer from "./Footer";
import styles from "./App.module.css";
function App() {

  const [tasks, setTasks] = useState([]);
  // console.log(tasks)
  // Add Task
  const addTask = (newTask) => {
   
    setTasks((prevTasks) => [
        

      ...prevTasks,
      {
        ...newTask,
        id: Date.now()
      }
    ]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div className={styles.container}>

      <Header />

      <TaskList
        tasks={tasks}
        addTask={addTask}
        deleteTask={deleteTask}
      />

      <Footer />

    </div>
  );
}

export default App;