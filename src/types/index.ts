// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'student';
  college?: string;
  rollNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Exam and Seating Types
export interface Exam {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: number; // in minutes
  collegeId: string;
  totalStudents: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExamCenter {
  id: string;
  name: string;
  location: string;
  capacity: number;
  collegeId: string;
}

export interface SeatArrangement {
  id: string;
  examId: string;
  centerId: string;
  rollNumber: string;
  studentName: string;
  seatNumber: string;
  row: number;
  column: number;
  createdAt: string;
}

export interface SeatingPlan {
  id: string;
  examId: string;
  arrangements: SeatArrangement[];
  totalSeats: number;
  occupiedSeats: number;
  createdAt: string;
  updatedAt: string;
}

// College and Organization Types
export interface College {
  id: string;
  name: string;
  code: string;
  location: string;
  state: string;
  contactEmail: string;
  contactPhone: string;
  isActive: boolean;
  createdAt: string;
}

// Search and Filter Types
export interface SearchFilters {
  rollNumber?: string;
  studentName?: string;
  examId?: string;
  centerId?: string;
  date?: string;
}

export interface SearchResult {
  student: {
    rollNumber: string;
    name: string;
  };
  exam: {
    title: string;
    date: string;
    time: string;
  };
  seating: {
    centerName: string;
    location: string;
    seatNumber: string;
    row: number;
    column: number;
  };
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  rollNumber?: string;
  college: string;
}

export interface ExamForm {
  title: string;
  date: string;
  time: string;
  duration: number;
  centerId: string;
}

// Component Props Types
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'time';
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// Utility Types
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface LoadingState {
  status: Status;
  error?: string;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<any>;
  requiresAuth?: boolean;
  role?: 'admin' | 'student';
}

// Theme and UI Types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
  };
}

export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ComponentVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'; 