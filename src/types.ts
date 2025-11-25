export enum UserRole {
  CODEP = 'CODEP',
  STUDENT = 'CURSISTA',
  INSTRUCTOR = 'INSTRUTOR'
}

export enum CourseStatus {
  OPEN = 'Aberto',
  IN_PROGRESS = 'Em Andamento',
  COMPLETED = 'Concluído',
  PLANNED = 'Planejado'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  jobTitle?: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  startDate: string;
  endDate: string;
  status: CourseStatus;
  participants: number;
  maxParticipants: number;
  category: string;
  description: string;
  image: string;
}

export interface KpiData {
  name: string;
  value: number;
  color?: string;
}

export interface Certificate {
  id: string;
  courseTitle: string;
  issueDate: string;
  hours: number;
  downloadUrl: string;
}