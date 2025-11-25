import React from 'react';
import { UserRole } from '../types';
import { BookOpen } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Brand */}
        <div className="bg-blue-600 p-10 md:w-1/2 flex flex-col justify-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="h-10 w-10" />
              <span className="text-3xl font-bold tracking-tight">CODEP</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Gestão de Desenvolvimento de Pessoas</h2>
            <p className="text-blue-100 text-lg leading-relaxed">
              Sistema integrado para coordenação, gestão de cursos, instrutores e desenvolvimento profissional dos servidores.
            </p>
          </div>
        </div>

        {/* Right Side: Role Selection */}
        <div className="p-10 md:w-1/2 flex flex-col justify-center bg-white">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Bem-vindo(a)</h3>
          <p className="text-gray-500 mb-8">Selecione seu perfil para acessar o sistema.</p>

          <div className="space-y-4">
            <button
              onClick={() => onLogin(UserRole.CODEP)}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:ring-1 hover:ring-blue-500 hover:bg-blue-50 transition-all text-left flex items-center gap-4 group"
            >
              <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors">
                <svg className="h-6 w-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <span className="block font-semibold text-gray-900">Coordenação (CODEP)</span>
                <span className="text-sm text-gray-500">Gestão administrativa e relatórios</span>
              </div>
            </button>

            <button
              onClick={() => onLogin(UserRole.STUDENT)}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-green-500 hover:ring-1 hover:ring-green-500 hover:bg-green-50 transition-all text-left flex items-center gap-4 group"
            >
              <div className="bg-green-100 p-3 rounded-lg group-hover:bg-green-200 transition-colors">
                <svg className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <span className="block font-semibold text-gray-900">Cursista / Aluno</span>
                <span className="text-sm text-gray-500">Inscrições, certificados e cursos</span>
              </div>
            </button>

            <button
              onClick={() => onLogin(UserRole.INSTRUCTOR)}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-purple-500 hover:ring-1 hover:ring-purple-500 hover:bg-purple-50 transition-all text-left flex items-center gap-4 group"
            >
              <div className="bg-purple-100 p-3 rounded-lg group-hover:bg-purple-200 transition-colors">
                <svg className="h-6 w-6 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <div>
                <span className="block font-semibold text-gray-900">Instrutor / Palestrante</span>
                <span className="text-sm text-gray-500">Minhas turmas e materiais</span>
              </div>
            </button>
          </div>
          
          <p className="mt-8 text-xs text-center text-gray-400">
            Versão 2.0.1 • CODEP &copy; 2024
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;