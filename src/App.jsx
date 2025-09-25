import { useState, useEffect } from 'react';
import enter from './enter.svg';
import './App.css';

function App() {

  // ---------------------------
  // Added Use State
  // ---------------------------
  const [tasks, setTasks] = useState([
    { title: 'Calculus Class', date: '30 Februari 2025', time: '11:00 PM', status: 'Active', completed: false },
    { title: 'Physics Class', date: '30 Februari 2025', time: '10:00 PM', status: 'Active', completed: false },
    { title: 'Organization Meeting', date: '1 March 2025', time: '08:00 PM', status: 'Active', completed: false },
    { title: 'Meeting with Lecturer', date: '2 March 2025', time: '05:00 PM', status: 'Active', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    console.log('Tasks updated:', tasks);
  }, [tasks]);

  const handleInputChange = (e) => setNewTask(e.target.value);

  // ---------------------------
  // Updated Add Task
  // ---------------------------
  const handleAddTask = () => {
    if (!newTask) return;
    const now = new Date();
    const taskToAdd = {
      title: newTask,
      date: now.toLocaleDateString(),  // e.g., "25/09/2025"
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // e.g., "17:45"
      status: 'Active',
      completed: false,
    };
    setTasks([...tasks, taskToAdd]);
    setNewTask('');
  };

  // ---------------------------
  // Function to Toggle Complete
  // ---------------------------
  const handleToggleCompleted = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // ---------------------------
  // Function to remove a task
  // ---------------------------
  const handleRemoveTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="flex justify-center w-full min-h-screen bg-[#212121] text-white">
      <header className="absolute top-0 text-xl p-5 bg-[#303030] w-full text-center rounded-lg shadow-sm">
        To-Do List App
      </header>
      <main className="pt-36 w-3/4">
        {/* User Prompt */}
        <div className="flex justify-center">
          <input
            className="bg-[#303030] p-4 rounded-2xl w-3/4 shadow-md"
            placeholder="Type your task here..."
            value={newTask}
            onChange={handleInputChange}
          />
          <button
            className="pl-2 h-12 pt-2 scale-95"
            onClick={handleAddTask}
          >
            <img src={enter} alt="enter" className="w-full h-full" />
          </button>
        </div>

        <div className="p-6" />

        {/* To-Do List */}
        <div className="flex justify-center">
          <div className="w-[85%] flex flex-col gap-y-4">
            <p className="font-semibold text-xl">📋 Your To-Do List</p>
            <hr />

            {tasks.map((task, index) => (
              <div
                key={index}
                className={`bg-[#303030] p-4 rounded-2xl shadow-lg flex justify-between items-center ${
                  task.completed ? 'opacity-50 line-through' : ''
                }`}
              >
                <div>
                  <p className="text-base">
                    <span className="text-xl font-semibold">{task.title}</span>
                    <br />
                    <br />
                    Date: {task.date},
                    <br />
                    Time: {task.time}
                    <br />
                    Status: {task.status}
                    <br />
                  </p>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleCompleted(index)}
                  />
                </div>

                <button
                  onClick={() => handleRemoveTask(index)}
                  className="ml-4 bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
