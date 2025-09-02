"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Trophy, Code, Plus, Eye, Heart } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { explanationService } from "../../lib/explanation";
import { Explanation } from "../../types/explanation";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [recentExplanations, setRecentExplanations] = useState<Explanation[]>(
    []
  );
  const [loadingExplanations, setLoadingExplanations] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    const fetchRecentExplanations = async () => {
      if (!isAuthenticated) return;

      try {
        setLoadingExplanations(true);
        const response = await explanationService.getMyExplanations(1, 3);
        setRecentExplanations(response.explanations);
      } catch (error) {
        console.error("Failed to fetch recent explanations:", error);
      } finally {
        setLoadingExplanations(false);
      }
    };

    fetchRecentExplanations();
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg text-gray-600">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const getLanguageIcon = (language: string) => {
    switch (language) {
      case "cpp":
        return "🔵";
      case "c":
        return "⚪";
      case "java":
        return "☕";
      case "python":
        return "🐍";
      default:
        return "💻";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                স্বাগতম, {user.fullName}! 🎉
              </h1>
              <p className="text-gray-600">
                আপনার প্রোগ্রামিং যাত্রার ড্যাশবোর্ডে আপনাকে স্বাগতম
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-sm text-gray-600">Level</p>
                <p className="font-semibold text-blue-600 capitalize">
                  {user.level}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <Link href="/explanations/create">
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Plus className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">নতুন ব্যাখ্যা</h3>
                  <p className="text-sm text-gray-600">
                    একটি নতুন সমস্যার ব্যাখ্যা লিখুন
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/explanations">
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">সব ব্যাখ্যা</h3>
                  <p className="text-sm text-gray-600">
                    অন্যদের ব্যাখ্যা দেখুন
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">আপনার স্কোর</h3>
                <p className="text-sm text-gray-600">
                  মোট ব্যাখ্যা: {recentExplanations.length}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Explanations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              আপনার সাম্প্রতিক ব্যাখ্যা
            </h2>
            <Link
              href="/explanations"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              সব দেখুন →
            </Link>
          </div>

          {loadingExplanations ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : recentExplanations.length > 0 ? (
            <div className="space-y-4">
              {recentExplanations.map((explanation, index) => (
                <motion.div
                  key={explanation._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <Link href={`/explanations/${explanation._id}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm">
                            {getLanguageIcon(explanation.programmingLanguage)}
                          </span>
                          <span className="text-xs text-gray-500 uppercase font-medium">
                            {explanation.programmingLanguage}
                          </span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500 capitalize">
                            {explanation.difficulty}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {explanation.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {explanation.problemName}
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-2">
                          {explanation.content.length > 100
                            ? `${explanation.content.substring(0, 100)}...`
                            : explanation.content}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 ml-4">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{explanation.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{explanation.likes?.length || 0}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                কোন ব্যাখ্যা নেই
              </h3>
              <p className="text-gray-600 mb-4">
                আপনি এখনো কোন ব্যাখ্যা লেখেননি
              </p>
              <Link href="/explanations/create">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  প্রথম ব্যাখ্যা লিখুন
                </button>
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
