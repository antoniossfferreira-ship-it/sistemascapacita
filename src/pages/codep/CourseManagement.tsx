import React from 'react';
import { courses } from '../../services/mockData';
import { Plus, Search, Edit, Trash, Users } from 'lucide-react';
import { CourseStatus } from '../../types';

const CourseManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestão de Cursos</h1>
          <p className="text-gray-500 mt-1">Gerencie cursos, inscrições e status.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-sm transition-colors">
          <Plus className="h-5 w-5" />
          Novo Curso
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center gap-4 bg-gray-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar curso..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none text-sm"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white outline-none">
              <option>Todos Status</option>
              <option>Abertos</option>
              <option>Em Andamento</option>
              <option>Concluídos</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Curso</th>
              <th className="px-6 py-4">Instrutor</th>
              <th className="px-6 py-4">Período</th>
              <th className="px-6 py-4">Inscritos</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                      <img src={course.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{course.title}</p>
                      <p className="text-xs text-gray-500">{course.category}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">{course.instructor}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col text-xs">
                    <span>{new Date(course.startDate).toLocaleDateString('pt-BR')}</span>
                    <span className="text-gray-400">até {new Date(course.endDate).toLocaleDateString('pt-BR')}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-gray-200 rounded-full h-2 max-w-[80px]">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(course.participants / course.maxParticipants) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium">{course.participants}/{course.maxParticipants}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                    ${course.status === CourseStatus.OPEN ? 'bg-green-50 text-green-700 border-green-200' : 
                      course.status === CourseStatus.IN_PROGRESS ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      course.status === CourseStatus.PLANNED ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                      'bg-gray-100 text-gray-600 border-gray-200'
                    }`}>
                    {course.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition-colors" title="Editar">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-green-600 transition-colors" title="Gerir Inscritos">
                      <Users className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600 transition-colors" title="Excluir">
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CourseManagement;