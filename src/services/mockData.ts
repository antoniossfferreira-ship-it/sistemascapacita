import { Course, CourseStatus, UserRole, User, KpiData, Certificate } from '../types';

export const profiles: Record<UserRole, User> = {
  [UserRole.CODEP]: {
    id: '1',
    name: 'Ana Silva',
    role: UserRole.CODEP,
    avatar: 'https://ui-avatars.com/api/?name=Ana+Silva&background=0284c7&color=fff',
    jobTitle: 'Coordenadora de Desenvolvimento'
  },
  [UserRole.STUDENT]: {
    id: '2',
    name: 'Carlos Oliveira',
    role: UserRole.STUDENT,
    avatar: 'https://ui-avatars.com/api/?name=Carlos+Oliveira&background=10b981&color=fff',
    jobTitle: 'Analista Administrativo'
  },
  [UserRole.INSTRUCTOR]: {
    id: '3',
    name: 'Dr. Roberto Mendes',
    role: UserRole.INSTRUCTOR,
    avatar: 'https://ui-avatars.com/api/?name=Roberto+Mendes&background=8b5cf6&color=fff',
    jobTitle: 'Instrutor Especialista'
  }
};

export const currentUser: User = profiles[UserRole.CODEP];

export const courses: Course[] = [
  {
    id: 'c1',
    title: 'Gestão Administrativa Moderna',
    instructor: 'Dr. Carlos Mendes',
    startDate: '2024-03-10',
    endDate: '2024-03-15',
    status: CourseStatus.IN_PROGRESS,
    participants: 45,
    maxParticipants: 50,
    category: 'Gestão',
    description: 'Técnicas avançadas de administração pública e privada.',
    image: 'https://picsum.photos/400/200?random=1'
  },
  {
    id: 'c2',
    title: 'Liderança e Gestão de Pessoas',
    instructor: 'Mariana Costa',
    startDate: '2024-04-01',
    endDate: '2024-04-05',
    status: CourseStatus.OPEN,
    participants: 12,
    maxParticipants: 40,
    category: 'Liderança',
    description: 'Desenvolvimento de competências para novos líderes.',
    image: 'https://picsum.photos/400/200?random=2'
  },
  {
    id: 'c3',
    title: 'Compliance e Ética',
    instructor: 'Roberto Almeida',
    startDate: '2024-02-15',
    endDate: '2024-02-20',
    status: CourseStatus.COMPLETED,
    participants: 60,
    maxParticipants: 60,
    category: 'Jurídico',
    description: 'Normas de compliance e ética no ambiente de trabalho.',
    image: 'https://picsum.photos/400/200?random=3'
  },
  {
    id: 'c4',
    title: 'Excel Avançado para Negócios',
    instructor: 'Luciano Huck',
    startDate: '2024-05-20',
    endDate: '2024-05-25',
    status: CourseStatus.PLANNED,
    participants: 0,
    maxParticipants: 30,
    category: 'Tecnologia',
    description: 'Automação de planilhas e dashboards.',
    image: 'https://picsum.photos/400/200?random=4'
  }
];

export const kpiStats: KpiData[] = [
  { name: 'Cursos Realizados', value: 24 },
  { name: 'Participantes Ativos', value: 850 },
  { name: 'Taxa de Conclusão', value: 92 },
  { name: 'Horas de Treinamento', value: 3400 }
];

export const demandByArea: KpiData[] = [
  { name: 'Gestão', value: 40, color: '#3b82f6' },
  { name: 'Tecnologia', value: 30, color: '#10b981' },
  { name: 'Liderança', value: 20, color: '#f59e0b' },
  { name: 'Outros', value: 10, color: '#6b7280' }
];

export const myCertificates: Certificate[] = [
  { id: 'cert1', courseTitle: 'Gestão do Tempo', issueDate: '10/01/2024', hours: 8, downloadUrl: '#' },
  { id: 'cert2', courseTitle: 'Comunicação Não Violenta', issueDate: '15/02/2024', hours: 12, downloadUrl: '#' },
];