import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import CodepDashboard from './pages/codep/CodepDashboard';
import CourseManagement from './pages/codep/CourseManagement';
import StudentDashboard from './pages/student/StudentDashboard';
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import Login from './pages/Login';
import { User, UserRole } from './types';
import { profiles } from './services/mockData';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: UserRole) => {
    // Carrega o perfil correto baseado na escolha do usuário
    const newUser = profiles[role];
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          {/* Routes based on Role */}
          {user.role === UserRole.CODEP && (
            <>
              <Route path="/" element={<CodepDashboard />} />
              <Route path="/courses" element={<CourseManagement />} />
              <Route path="/participants" element={<div className="p-4 bg-white rounded shadow">Módulo de Participantes (Em Breve)</div>} />
              <Route path="/reports" element={<div className="p-4 bg-white rounded shadow">Relatórios Avançados (Em Breve)</div>} />
            </>
          )}

          {user.role === UserRole.STUDENT && (
            <>
              <Route path="/" element={<StudentDashboard user={user} />} />
              <Route path="/catalog" element={<div className="p-4 bg-white rounded shadow">Catálogo de Cursos (Em Breve)</div>} />
              <Route path="/certificates" element={<div className="p-4 bg-white rounded shadow">Meus Certificados (Em Breve)</div>} />
            </>
          )}

          {user.role === UserRole.INSTRUCTOR && (
            <>
              <Route path="/" element={<InstructorDashboard user={user} />} />
              <Route path="/my-classes" element={<div className="p-4 bg-white rounded shadow">Minhas Turmas (Em Breve)</div>} />
              <Route path="/uploads" element={<div className="p-4 bg-white rounded shadow">Envio de Arquivos (Em Breve)</div>} />
            </>
          )}

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;