import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchTasks(token);
    }
  }, [navigate]);

  const fetchTasks = async (token) => {
    try {
      const response = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/tasks', 
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle(''); 
      setDescription(''); 
      fetchTasks(token); 
    } catch (error) {
      console.error('Error adding task', error);
      alert("Failed to add task. Make sure your backend is running!");
    }
  };

  const handleDeleteTask = async (id) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks(token); 
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  // NEW: Edit Task Function
  const handleEditTask = async (task) => {
    const newTitle = window.prompt("Edit Task Title:", task.title);
    const newDesc = window.prompt("Edit Description:", task.description);

    // Only update if the user typed a new title
    if (newTitle) {
      const token = localStorage.getItem('token');
      try {
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`, 
          { title: newTitle, description: newDesc },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks(token); // Refresh the list
      } catch (error) {
        console.error('Error updating task', error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Tasks</h2>
        <button onClick={handleLogout} style={{ padding: '8px 16px', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px', padding: '15px', background: '#f4f4f4', borderRadius: '8px' }}>
        <input 
          type="text" 
          placeholder="Task Title (e.g., Complete Assignment)" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input 
          type="text" 
          placeholder="Description (Optional)" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Add Task
        </button>
      </form>

      <div style={{ marginTop: '30px' }}>
        {tasks.length === 0 ? (
          <p>No tasks yet! Add one above.</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #ddd' }}>
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
                <p style={{ margin: 0, color: '#555' }}>{task.description}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handleEditTask(task)} 
                  style={{ padding: '6px 12px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDeleteTask(task._id)} 
                  style={{ padding: '6px 12px', background: '#e0e0e0', border: 'none', borderRadius: '5px', cursor: 'pointer', color: '#333' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;