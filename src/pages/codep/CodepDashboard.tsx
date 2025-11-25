import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { kpiStats, demandByArea } from '../../services/mockData';
import { Users, GraduationCap, CheckCircle, Clock, TrendingUp, CalendarCheck, BookOpen, Award } from 'lucide-react';

const CodepDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Visão Geral da CODEP</h1>
        <p className="text-gray-500 mt-1">Acompanhe os indicadores chave de desempenho dos treinamentos.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Cursos Realizados</p>
            <p className="text-2xl font-bold text-gray-900">{kpiStats[0].value}</p>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> +12% vs ano anterior
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Participantes Ativos</p>
            <p className="text-2xl font-bold text-gray-900">{kpiStats[1].value}</p>
            <span className="text-xs text-gray-400">Total de servidores treinados</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Taxa de Conclusão</p>
            <p className="text-2xl font-bold text-gray-900">{kpiStats[2].value}%</p>
            <span className="text-xs text-green-600">Meta atingida</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Horas de Treino</p>
            <p className="text-2xl font-bold text-gray-900">{kpiStats[3].value}h</p>
            <span className="text-xs text-gray-400">Acumulado do ano</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Participação por Mês</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Jan', value: 40 }, { name: 'Fev', value: 30 }, { name: 'Mar', value: 65 },
                { name: 'Abr', value: 50 }, { name: 'Mai', value: 80 }, { name: 'Jun', value: 45 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <Tooltip 
                  cursor={{fill: '#f9fafb'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Demanda por Área</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demandByArea}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {demandByArea.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {demandByArea.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white p-4 rounded-xl shadow-md transition-all flex items-center justify-between group">
           <div className="text-left">
             <p className="font-bold">Criar Novo Curso</p>
             <p className="text-sm text-blue-100 opacity-80">Publicar treinamento</p>
           </div>
           <div className="bg-white/20 p-2 rounded-lg group-hover:scale-110 transition-transform">
             <BookOpen className="h-6 w-6" />
           </div>
         </button>

         <button className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-md text-gray-800 p-4 rounded-xl transition-all flex items-center justify-between group">
           <div className="text-left">
             <p className="font-bold">Emitir Certificados</p>
             <p className="text-sm text-gray-500">Processo em lote</p>
           </div>
           <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-blue-50 text-gray-600 group-hover:text-blue-600 transition-colors">
             <Award className="h-6 w-6" />
           </div>
         </button>

         <button className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-md text-gray-800 p-4 rounded-xl transition-all flex items-center justify-between group">
           <div className="text-left">
             <p className="font-bold">Agendar Sala</p>
             <p className="text-sm text-gray-500">Reservar auditório</p>
           </div>
           <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-blue-50 text-gray-600 group-hover:text-blue-600 transition-colors">
             <CalendarCheck className="h-6 w-6" />
           </div>
         </button>
      </div>
    </div>
  );
};

export default CodepDashboard;