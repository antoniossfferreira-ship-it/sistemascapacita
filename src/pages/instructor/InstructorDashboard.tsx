import React from 'react';
import { courses } from '../../services/mockData';
import { Calendar, Users, FileText, MessageCircle, UploadCloud, ChevronRight } from 'lucide-react';
import { User } from '../../types';

interface InstructorDashboardProps {
  user: User;
}

const InstructorDashboard: React.FC<InstructorDashboardProps> = ({ user }) => {
  const myCourses = courses.slice(0, 2); // Simulating assigned courses

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Olá, {user.name}</h1>
        <p className="text-gray-500 mt-1">Gerencie suas turmas, materiais e agenda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-6 rounded-xl shadow-md">
          <div className="flex justify-between items-start mb-8">
            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
              <Calendar className="h-6 w-6" />
            </div>
            <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">Próximo</span>
          </div>
          <h3 className="text-3xl font-bold mb-1">10 MAR</h3>
          <p className="font-medium text-indigo-100">Gestão Administrativa</p>
          <p className="text-xs text-indigo-200 mt-1">Sala 302 • 08:00 - 12:00</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">4.8/5.0</p>
              <p className="text-xs text-gray-500">Média de Avaliação</p>
            </div>
          </div>
          <button className="w-full py-2 text-sm text-gray-600 hover:text-blue-600 font-medium border-t border-gray-100 flex items-center justify-center gap-1">
            Ver feedbacks <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
           <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">3 Pendentes</p>
              <p className="text-xs text-gray-500">Declarações de Execução</p>
            </div>
          </div>
          <button className="w-full py-2 text-sm text-gray-600 hover:text-blue-600 font-medium border-t border-gray-100 flex items-center justify-center gap-1">
            Baixar docs <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Classes List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Minhas Turmas Ativas</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">Ver calendário completo</button>
          </div>
          <div className="divide-y divide-gray-100">
            {myCourses.map(course => (
              <div key={course.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4 hover:bg-gray-50 transition-colors">
                <img src={course.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{course.title}</h4>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {course.startDate}</span>
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {course.participants} inscritos</span>
                  </div>
                </div>
                <div className="flex gap-2">
                   <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
                     Lista de Chamada
                   </button>
                   <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                     Acessar Turma
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Widget */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Material Didático</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-3">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium text-gray-900">Clique para enviar</p>
            <p className="text-xs text-gray-500 mt-1">PDF, PPTX ou DOCX (Max 10MB)</p>
          </div>
          <div className="mt-6">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Arquivos Recentes</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                <div className="flex items-center gap-2 text-gray-700 truncate">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="truncate">Apostila_Modulo_1.pdf</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Enviado</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                <div className="flex items-center gap-2 text-gray-700 truncate">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="truncate">Slide_Apresentacao.pptx</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Enviado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;