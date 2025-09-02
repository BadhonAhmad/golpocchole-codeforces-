"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { explanationService } from '@/lib/explanation';
import { CreateExplanationData } from '@/types/explanation';

const explanationSchema = z.object({
  problemId: z.string().min(1, 'Problem ID is required').max(50, 'Problem ID cannot exceed 50 characters'),
  problemName: z.string().min(1, 'Problem name is required').max(200, 'Problem name cannot exceed 200 characters'),
  title: z.string().min(1, 'Title is required').max(200, 'Title cannot exceed 200 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters').max(50000, 'Content cannot exceed 50000 characters'),
  code: z.string().min(1, 'Solution code is required').max(10000, 'Code cannot exceed 10000 characters'),
  programmingLanguage: z.enum(['cpp', 'c', 'java', 'python']).optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  tags: z.array(z.string()).optional(),
  isPublic: z.boolean().optional(),
}) satisfies z.ZodType<CreateExplanationData>;

type ExplanationForm = CreateExplanationData;

export default function CreateExplanationPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [tagInput, setTagInput] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ExplanationForm>({
    resolver: zodResolver(explanationSchema),
    defaultValues: {
      problemId: '',
      problemName: '',
      title: '',
      content: '',
      code: '',
      programmingLanguage: 'cpp',
      difficulty: 'medium',
      tags: [],
      isPublic: true,
    },
  });

  const tags = watch('tags') || [];

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setValue('tags', [...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue('tags', tags.filter(tag => tag !== tagToRemove));
  };

  const onSubmit = async (data: ExplanationForm) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // The data from the form should match the API requirements
      const explanation = await explanationService.createExplanation(data);
      router.push(`/explanations/${explanation._id}`);
    } catch {
      setSubmitError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Create New Explanation
              </h1>
              <p className="text-gray-600 text-lg">
                Share your problem-solving approach with the community
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Problem Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem ID *
                  </label>
                  <Input
                    {...register('problemId')}
                    placeholder="e.g., CF-1234A"
                    error={errors.problemId?.message}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem Name *
                  </label>
                  <Input
                    {...register('problemName')}
                    placeholder="e.g., Two Sum"
                    error={errors.problemName?.message}
                  />
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Explanation Title *
                </label>
                <Input
                  {...register('title')}
                  placeholder="e.g., সহজ পদ্ধতিতে Two Sum সমাধান"
                  error={errors.title?.message}
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Explanation Content *
                </label>
                <textarea
                  {...register('content')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
                  rows={12}
                  placeholder="Write your detailed explanation here in Bengali or English. Explain the problem, approach, and solution step by step..."
                />
                {errors.content && (
                  <p className="mt-2 text-sm text-red-600">{errors.content.message}</p>
                )}
              </div>

              {/* Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Solution Code *
                </label>
                <textarea
                  {...register('code')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500 font-mono text-sm"
                  rows={15}
                  placeholder="Paste your solution code here..."
                />
                {errors.code && (
                  <p className="mt-2 text-sm text-red-600">{errors.code.message}</p>
                )}
              </div>

              {/* Language and Difficulty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Programming Language
                  </label>
                  <Select
                    {...register('programmingLanguage')}
                    options={[
                      { value: 'cpp', label: 'C++' },
                      { value: 'c', label: 'C' },
                      { value: 'java', label: 'Java' },
                      { value: 'python', label: 'Python' },
                    ]}
                    error={errors.programmingLanguage?.message}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level
                  </label>
                  <Select
                    {...register('difficulty')}
                    options={[
                      { value: 'easy', label: 'Easy' },
                      { value: 'medium', label: 'Medium' },
                      { value: 'hard', label: 'Hard' },
                    ]}
                    error={errors.difficulty?.message}
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Add a tag (e.g., Array, Dynamic Programming)"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={addTag}
                    variant="outline"
                    className="shrink-0"
                  >
                    Add
                  </Button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-1 text-purple-600 hover:text-purple-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Visibility */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  {...register('isPublic')}
                  id="isPublic"
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label htmlFor="isPublic" className="text-sm font-medium text-gray-700">
                  Make this explanation public
                </label>
              </div>

              {/* Submit Button */}
              {submitError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{submitError}</p>
                </div>
              )}

              <div className="flex gap-4 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Creating...' : 'Create Explanation'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
