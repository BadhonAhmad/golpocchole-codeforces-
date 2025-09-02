"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { explanationService } from '@/lib/explanation';
import { Explanation } from '@/types/explanation';

export default function ExplanationsPage() {
  const router = useRouter();
  const [explanations, setExplanations] = useState<Explanation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(12);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setCurrentUser(payload.userId);
      } catch {
        console.error('Invalid token');
      }
    }

    const fetchExplanations = async () => {
      try {
        setLoading(true);
        
        const result = await explanationService.getAllExplanations({
          page: currentPage,
          limit: limit,
          search: searchTerm || undefined,
          programmingLanguage: (languageFilter as 'cpp' | 'c' | 'java' | 'python') || undefined,
          difficulty: (difficultyFilter as 'easy' | 'medium' | 'hard') || undefined,
        });
        
        setExplanations(result.explanations);
        setTotalPages(result.pagination.pages);
      } catch {
        setError('An error occurred while loading explanations');
      } finally {
        setLoading(false);
      }
    };

    fetchExplanations();
  }, [currentPage, searchTerm, languageFilter, difficultyFilter, sortBy, limit]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLanguageFilter('');
    setDifficultyFilter('');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLanguageIcon = (programmingLanguage: string) => {
    switch (programmingLanguage) {
      case 'cpp': return '⚡';
      case 'c': return '🔧';
      case 'java': return '☕';
      case 'python': return '🐍';
      default: return '💻';
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Community Explanations
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              Learn from detailed problem explanations shared by the community
            </p>
            
            {currentUser && (
              <Button
                onClick={() => router.push('/explanations/create')}
                className="mb-6"
              >
                ✨ Create New Explanation
              </Button>
            )}
          </div>

          {/* Filters */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4">
              <div className="md:col-span-2">
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search explanations..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                />
              </div>

              <Select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                options={[
                  { value: '', label: 'All Languages' },
                  { value: 'cpp', label: 'C++' },
                  { value: 'c', label: 'C' },
                  { value: 'java', label: 'Java' },
                  { value: 'python', label: 'Python' },
                ]}
              />

              <Select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                options={[
                  { value: '', label: 'All Difficulties' },
                  { value: 'easy', label: 'Easy' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'hard', label: 'Hard' },
                ]}
              />

              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                options={[
                  { value: 'newest', label: 'Newest First' },
                  { value: 'oldest', label: 'Oldest First' },
                  { value: 'mostLiked', label: 'Most Liked' },
                  { value: 'mostViewed', label: 'Most Viewed' },
                ]}
              />

              <Button
                onClick={clearFilters}
                variant="outline"
                className="w-full"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading explanations...</p>
            </div>
          )}

          {/* Explanations Grid */}
          {!loading && explanations.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {explanations.map((explanation) => (
                  <div
                    key={explanation._id}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-shadow cursor-pointer"
                    onClick={() => router.push(`/explanations/${explanation._id}`)}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {explanation.problemId}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(explanation.difficulty)}`}>
                        {explanation.difficulty}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {explanation.title}
                    </h3>

                    {/* Problem Name */}
                    <p className="text-gray-600 mb-3 text-sm line-clamp-1">
                      Problem: {explanation.problemName}
                    </p>

                    {/* Tags */}
                    {explanation.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {explanation.tags.slice(0, 3).map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                        {explanation.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{explanation.tags.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          {getLanguageIcon(explanation.programmingLanguage)}
                          {explanation.programmingLanguage.toUpperCase()}
                        </span>
                        <span>👁️ {explanation.views}</span>
                        <span>❤️ {explanation.likeCount}</span>
                      </div>
                      <span>{formatDate(explanation.createdAt)}</span>
                    </div>

                    {/* Author */}
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        By <span className="font-medium">{explanation.author.username}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4">
                  <Button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  
                  <span className="text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <Button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}

          {/* No Results */}
          {!loading && explanations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No explanations found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || languageFilter || difficultyFilter
                  ? 'Try adjusting your filters or search terms.'
                  : 'Be the first to create an explanation!'}
              </p>
              {currentUser && (
                <Button onClick={() => router.push('/explanations/create')}>
                  Create First Explanation
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
