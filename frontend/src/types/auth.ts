export interface User {
  _id: string;
  username: string;
  email: string;
  fullName: string;
  level: 'newbie' | 'pupil' | 'specialist' | 'expert';
  institution?: string;
  bio?: string;
  problemsSolved: number;
  rating: number;
  avatar?: string;
  isVerified: boolean;
  lastLoginDate: string;
  joinDate: string;
}

export interface AuthResponse {
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: string;
  };
}

export interface ApiResponse<T = any> {
  statusCode: number;
  message: string;
  data: T;
  success: boolean;
  timestamp: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  fullName: string;
  level?: 'newbie' | 'pupil' | 'specialist' | 'expert';
  institution?: string;
  bio?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ValidationError {
  field: string;
  message: string;
}
