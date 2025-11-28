import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import TaskManagement from './pages/TaskManagement';
import UserManagement from './pages/UserManagement';


export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {currentPage === 'home' && <Home />}
        {currentPage === 'tasks' && <TaskManagement />}
        {currentPage === 'users' && <UserManagement />}
      </main>
    </div>
  );
}