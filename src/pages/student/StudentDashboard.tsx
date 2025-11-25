import React from 'react';
import { courses, myCertificates } from '../../services/mockData';
import { Clock, BookOpen, CheckCircle, Download, Star, MapPin } from 'lucide-react';
import { CourseStatus, User } from '../../types';

interface StudentDashboardProps {
  user: User;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
  const activeCourse = courses.find(c => c.status === CourseStatus.IN_PROGRESS) || courses[0];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Olá, {user.name}!</h1>
          <p className="text-gray-500 mt-1">Bem-vindo(a) de volta ao Portal do Aluno.</p>
        </div>
        <div className="hidden md:block">
           <span className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-sm font-medium">
             <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
             Nível: Intermediário
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Course Card */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
            
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2 relative z-10">
              <Clock className="h-5 w-5 text-blue-600" />
              Curso em Andamento
            </h2>

            <div className="flex flex-col md:flex-row gap-6 relative z-10">
              <img 
                src={activeCourse.image} 
                alt="Curso" 
                className="w-full md:w-48 h-32 object-cover rounded-xl shadow-sm"
              />
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-gray-900">{activeCourse.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{activeCourse.description}</p>
                
                <div className="w-full bg-gray-100 rounded-full h-2.5 mt-2">
                  <div className="bg-blue-600 h-2.5 rounded-full w-[65%] shadow-sm"></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>65% Concluído</span>
                  <span>12 aulas restantes</span>
                </div>

                <div className="pt-2 flex gap-3">
                  <button className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                    Continuar Curso
                  </button>
                  <button className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Confirmar Presença
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Courses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Recomendado para Você</h2>
              <a href="#/catalog" className="text-sm text-blue-600 font-medium hover:underline">Ver todos</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.slice(1, 3).map(course => (
                <div key={course.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] uppercase font-bold rounded tracking-wide">
                      {course.category}
                    </span>
                    <button className="text-gray-300 hover:text-yellow-400">
                      <Star className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{course.title}</h3>
                  <p className="text-xs text-gray-500 mb-3">{course.startDate}</p>
                  <button className="w-full py-2 bg-blue-50 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
                    Ver Detalhes
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          
          {/* Stats Widget */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Seu Progresso</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 text-green-600 rounded-md">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">3 Cursos</p>
                    <p className="text-gray-500">Concluídos este ano</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 text-purple-600 rounded-md">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">45 Horas</p>
                    <p className="text-gray-500">Acumuladas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certificates Widget */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-gray-900">Últimos Certificados</h3>
            </div>
            <div className="space-y-3">
              {myCertificates.map(cert => (
                <div key={cert.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium text-gray-900 truncate">{cert.courseTitle}</p>
                    <p className="text-xs text-gray-500">{cert.issueDate}</p>
                  </div>
                  <button className="text-blue-600 hover:bg-blue-100 p-2 rounded-full transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm text-center text-gray-500 hover:text-gray-800 font-medium border-t border-gray-100">
              Ver histórico completo
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;