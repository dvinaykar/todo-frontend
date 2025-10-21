import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, ListTodo } from 'lucide-react';
import { taskService, Task } from '../services/taskService';
import AddTaskModal from "./AddTaskModal";
import ShowTaskModal from "./ShowTaskModal";



export const Dashboard = () => {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [priority, setPriority] =  useState<string>('')
  const [showModal, setShowModal] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);


  const fetchTasks = async (pageNumber: number = 0) => {
    try {
      setLoading(true);
      const data = await taskService.getTasks(priority, pageNumber, 3, 'priority');
      setTasks(data.content);
      setTotalPages(data.totalPages);
    } catch (err: any) {
      console.error(err);
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(page);
  }, [page, priority]);
  const handleTaskAdded = async ()=>{
    fetchTasks(page);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center">
            <ListTodo className="w-8 h-8 text-blue-400" />
            <span className="ml-2 text-xl font-bold">Todo App</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <ListTodo className="w-7 h-7 text-blue-400" />
          Your Tasks
        </h1>

        {/* Filter */}
      <div className="mb-6 flex items-center gap-4">
        <label htmlFor="priority" className="text-slate-300">
          Filter by Priority:
        </label>
        <select
          id="priority"
          value={priority}
          onChange={e => setPriority(e.target.value)}
          className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white"
        >
          <option value="">All</option> {/* <-- allows unselect */}
          {[1, 2, 3, 4, 5].map(p => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

        {loading ? (
          <p className="text-slate-300">Loading tasks...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : tasks.length === 0 ? (
          <p className="text-slate-400">No tasks found.</p>
        ) : (
          <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.id} 
              className="bg-white/10 border border-white/20 rounded-xl p-4 shadow-lg"
               onClick={() => {
                setSelectedTaskId(task.id);
                setShowTaskModal(true);
                }}>
                <h2 className="text-xl font-semibold text-blue-300">{task.title}</h2>
                <p className="text-slate-300">{task.description}</p>
                <div className="flex justify-between items-center mb-4">
                <div className="mt-2 text-sm text-slate-400">
                  Priority: <span className="text-white font-semibold">{task.priority}</span>
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  DueDate: <span className="text-white font-semibold">{task.dueDate}</span>
                </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-8 space-x-4">
          <button
            disabled={page === 0}
            onClick={() => setPage(prev => Math.max(prev - 1, 0))}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-slate-300">
            Page {page + 1} of {totalPages}
          </span>
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(prev => prev + 1)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
       <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h1></h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white"
        >
           Add Task
        </button>
      </div>

      {showModal && (
        <AddTaskModal
          onClose={() => setShowModal(false)}
          onTaskAdded={handleTaskAdded}
        />
      )}
      {showTaskModal && selectedTaskId !== null && (
      <ShowTaskModal
        onClose={() => {
          setShowTaskModal(false);
          setSelectedTaskId(null);
        }}
        taskId={selectedTaskId} 
        />
      )}
    </div>
    </div>
  );
};
