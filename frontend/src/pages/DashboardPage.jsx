import React, { useEffect, useState } from 'react'
import { LogOut, Plus, Trash2, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { differenceInHours } from 'date-fns';
import axiosInstance from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

const DashboardPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');
  const { user, logout } = useAuth();
  const fetchTodos = () => {
    setLoading(true);
    axiosInstance.get('/todos')
      .then((res) => {
        setTodos(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !deadline) {
      setError('Title and deadline are required');
      return;
    }
    setError('');
    axiosInstance.post('/todos', {
      title: title.trim(), deadline: new Date(deadline).toISOString(),
    })
      .then((res) => {
        setTodos((prev) => [res.data.data, ...prev]);
        setTitle('');
        setDeadline('');
      })
      .catch((err) => {
        setError(err.response?.data?.error?.message || 'Something went wrong');
      });
  };
  const handleToggle = (todo) => {
    axiosInstance
      .put(`/todos/${todo.id}`, { isCompleted: !todo.isCompleted })
      .then((res) => {
        setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data.data : t)));

      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure you want to delete it?')) return;

    axiosInstance
      .delete(`/todos/${id}`)
      .then(() => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  function getDeadlineIcon(deadline, isCompleted) {
    if (isCompleted) return 'completed';
    const now = new Date();
    const due = new Date(deadline);
    if (due < now) return 'overdue';
    const hoursLeft = differenceInHours(due, now);
    if (hoursLeft <= 24) return 'urgent';
    return 'normal';
  }


  return (
    <div className="grid min-h-screen justify-items-center bg-gray-50 px-4 py-10">
      <div className="grid w-full max-w-2xl gap-6">

        <div className="grid grid-flow-col items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            {user?.email && <p className="text-sm text-gray-500">{user.email}</p>}
          </div>
          <button
            onClick={logout}
            className="grid grid-flow-col items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </div>


        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <div className="grid gap-1.5">
              <label htmlFor="title" className="text-sm font-medium text-gray-700">
                Task Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                maxLength={150}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="deadline" className="text-sm font-medium text-gray-700">
                Deadline
              </label>
              <input
                id="deadline"
                type="date"
                value={deadline}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDeadline(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="grid grid-flow-col items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Add Task
            </button>
          </form>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>


        <div className="grid gap-3">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : todos.length === 0 ? (
            <p className="text-center text-gray-500">No tasks found</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="grid grid-flow-col items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => handleToggle(todo)}
                  className="h-4 w-4 accent-blue-600"
                />

                <span
                  className={`justify-self-start text-sm ${todo.isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'
                    }`}
                >
                  {getDeadlineIcon(todo.deadline, todo.isCompleted)} {todo.title}
                </span>

                <span className="justify-self-end text-xs text-gray-500">
                  {new Date(todo.deadline).toLocaleDateString()}
                </span>

                <button
                  onClick={() => handleDelete(todo.id)}
                  className="justify-self-end rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>

  );
};

export default DashboardPage;