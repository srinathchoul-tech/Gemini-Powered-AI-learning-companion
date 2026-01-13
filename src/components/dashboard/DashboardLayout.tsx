import React, { useState } from 'react';
import { 
  BookOpen, 
  Trophy, 
  BarChart3, 
  MessageCircle, 
  LogOut,
  Rocket,
  Menu,
  X,
  Search,
  Gamepad,
  BrainCircuit,
  ChevronRight
} from 'lucide-react';
import { useNavigate, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { Achievements } from './pages/Achievements';
import { Progress } from './pages/Progress';
import { MentorBot } from './pages/MentorBot';
import { Games } from './pages/Games';
import { GameDetail } from './pages/GameDetail';
import { Quizzes } from './pages/Quizzes';
import { QuizDetail } from './pages/QuizDetail';

export function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore((state) => ({ 
    user: state.user,
    logout: state.logout 
  }));

  const navItems = [
    { icon: BookOpen, label: 'My Courses', path: '/courses' },
    { icon: BrainCircuit, label: 'Quizzes', path: '/quizzes' },
    { icon: Gamepad, label: 'Learning Games', path: '/games' },
    { icon: Trophy, label: 'Achievements', path: '/achievements' },
    { icon: BarChart3, label: 'Progress', path: '/progress' },
    { icon: MessageCircle, label: 'MentorBot', path: '/mentor' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${isOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300 relative`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-3 top-9 bg-white rounded-full p-1.5 shadow-lg"
        >
          <ChevronRight className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        <div className="p-6">
          <Link to="/courses" className="flex items-center gap-3">
            <Rocket className="h-8 w-8 text-indigo-600" />
            {isOpen && <h1 className="text-xl font-bold text-gray-800">Mentora</h1>}
          </Link>
        </div>
        
        <nav className="mt-6">
          <div className="px-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center px-4 py-3 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg w-full ${
                  location.pathname.startsWith(item.path) ? 'bg-indigo-50 text-indigo-600' : ''
                }`}
              >
                <item.icon className="h-5 w-5" />
                {isOpen && <span className="ml-3">{item.label}</span>}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        {location.pathname === '/courses' && (
          <header className="bg-white shadow-sm">
            <div className="flex items-center justify-between px-8 py-5">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Welcome back, {user?.name}!
                </h1>
                <p className="text-gray-600">Continue your learning journey</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </button>
            </div>
            <div className="px-8 pb-5">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </form>
            </div>
          </header>
        )}

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<Navigate to="/courses" replace />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/quizzes/:id" element={<QuizDetail />} />
          <Route path="/games" element={<Games />} />
          <Route path="/game/:id" element={<GameDetail />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/mentor" element={<MentorBot />} />
        </Routes>
      </div>
    </div>
  );
}