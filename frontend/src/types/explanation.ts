export interface Explanation {
  _id: string;
  author: {
    _id: string;
    username: string;
    fullName: string;
    level: string;
    avatar?: string;
  };
  problemId: string;
  problemName: string;
  title: string;
  content: string;
  code: string;
  programmingLanguage: 'cpp' | 'c' | 'java' | 'python';
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  likes: string[];
  likeCount: number;
  views: number;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExplanationData {
  problemId: string;
  problemName: string;
  title: string;
  content: string;
  code: string;
  programmingLanguage?: 'cpp' | 'c' | 'java' | 'python';
  difficulty?: 'easy' | 'medium' | 'hard';
  tags?: string[];
  isPublic?: boolean;
}

export type UpdateExplanationData = Partial<CreateExplanationData>;

export interface ExplanationFilters {
  search?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  programmingLanguage?: 'cpp' | 'c' | 'java' | 'python';
  page?: number;
  limit?: number;
}

export interface ExplanationResponse {
  explanations: Explanation[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
