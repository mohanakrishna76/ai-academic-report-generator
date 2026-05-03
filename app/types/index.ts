export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface ReportFormData {
  title: string;
  date: string;
  participants: string;
  highlights: string;
  images: File[];
}

export interface Report {
  id: string;
  title: string;
  date: string;
  participants: string;
  highlights: string;
  content: string;
  createdAt: string;
  userId: string;
  imageCount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
