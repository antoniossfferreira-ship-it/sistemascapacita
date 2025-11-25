import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  FileText, 
  Calendar, 
  Settings, 
  LogOut,
  Award,
  UploadCloud,
  MessageSquare
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  role: UserRole;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, onLogout }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const getMenuItems = () => {
    switch (role) {
      case UserRole.CODEP:
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
          { icon: BookOpen, label: 'Gestão de Cursos', path: '/courses' },
          { icon: Users, label: 'Participantes', path: '/participants' },
          { icon: Users, label: 'Instrutores', path: '/instructors' },
          { icon: Calendar, label: 'Agenda & Salas', path: '/schedule' },
          { icon: FileText, label: 'Relatórios & KPIs', path: '/reports' },
        ];
      case UserRole.STUDENT:
        return [
          { icon: LayoutDashboard, label: 'Meu Painel', path: '/' },
          { icon: BookOpen, label: 'Catálogo de Cursos', path: '/catalog' },
          { icon: Award, label: 'Meus Certificados', path: '/certificates' },
          { icon: Calendar, label: 'Minha Agenda', path: '/schedule' },
        ];
      case UserRole.INSTRUCTOR:
        return [
          { icon: LayoutDashboard, label: 'Painel do Instrutor', path: '/' },
          { icon: BookOpen, label: 'Minhas Turmas', path: '/my-classes' },
          { icon: UploadCloud, label: 'Materiais & Docs', path: '/uploads' },
          { icon: MessageSquare, label: 'Feedbacks', path: '/feedback' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="flex flex-col h-full w-64 bg-slate-900 text-white fixed left-0 top-0 overflow-y-auto z-10">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-2 font-bold text-xl text-blue-400">
          <BookOpen className="h-8 w-8" />
          <span>CODEP</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Gestão de Desenvolvimento</p>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.path)
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Sair
        </button>
      </div>
    </div>
  );
};

export default Sidebar;