"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { explanationService } from "@/lib/explanation";
import { Explanation } from "@/types/explanation";

export default function ExplanationViewPage() {
  const params = useParams();
  const router = useRouter();
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setCurrentUser(payload.userId);
      } catch {
        console.error("Invalid token");
      }
    }

    const fetchExplanation = async () => {
      try {
        const explanation = await explanationService.getExplanationById(
          params.id as string
        );
        setExplanation(explanation);

        // Check if user liked this explanation (you can add this to the service later)
        if (explanation.likes.includes(currentUser || "")) {
          setIsLiked(true);
        }
      } catch {
        setError("An error occurred while loading the explanation");
      } finally {
        setLoading(false);
      }
    };

    fetchExplanation();
  }, [params.id, currentUser]);

  const handleLike = async () => {
    if (!currentUser) {
      router.push("/auth/login");
      return;
    }

    try {
      const updatedExplanation = await explanationService.toggleLike(
        params.id as string
      );
      setExplanation(updatedExplanation);
      setIsLiked(updatedExplanation.likes.includes(currentUser));
    } catch {
      console.error("Failed to like explanation");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getLanguageIcon = (programmingLanguage: string) => {
    switch (programmingLanguage) {
      case "cpp":
        return "⚡";
      case "c":
        return "🔧";
      case "java":
        return "☕";
      case "python":
        return "🐍";
      default:
        return "💻";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading explanation...</p>
        </div>
      </div>
    );
  }

  if (error || !explanation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            {error || "Explanation not found"}
          </p>
          <Button onClick={() => router.push("/explanations")}>
            Back to Explanations
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {explanation.problemId}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                      explanation.difficulty
                    )}`}
                  >
                    {explanation.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                    {getLanguageIcon(explanation.programmingLanguage)}{" "}
                    {explanation.programmingLanguage.toUpperCase()}
                  </span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {explanation.title}
                </h1>

                <h2 className="text-xl text-gray-600 mb-4">
                  Problem: {explanation.problemName}
                </h2>

                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <span>By {explanation.author.username}</span>
                  <span>{formatDate(explanation.createdAt)}</span>
                  <span>👁️ {explanation.views} views</span>
                  <span>❤️ {explanation.likeCount} likes</span>
                </div>
              </div>

              <div className="flex gap-3 ml-6">
                {currentUser && (
                  <Button
                    onClick={handleLike}
                    variant={isLiked ? "primary" : "outline"}
                    className="flex items-center gap-2"
                  >
                    ❤️ {isLiked ? "Liked" : "Like"}
                  </Button>
                )}

                {currentUser === explanation.author._id && (
                  <Button
                    onClick={() =>
                      router.push(`/explanations/${explanation._id}/edit`)
                    }
                    variant="outline"
                  >
                    Edit
                  </Button>
                )}

                <Button
                  onClick={() => router.push("/explanations")}
                  variant="outline"
                >
                  Back
                </Button>
              </div>
            </div>

            {/* Tags */}
            {explanation.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {explanation.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Explanation */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                📖 Explanation
              </h3>
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {explanation.content}
                </div>
              </div>
            </div>

            {/* Code */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                💻 Solution Code
              </h3>
              <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
                <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
                  {explanation.code}
                </pre>
              </div>

              {/* Copy button */}
              <div className="mt-4 flex justify-end">
                <Button
                  onClick={() => {
                    navigator.clipboard.writeText(explanation.code);
                    // You could add a toast notification here
                  }}
                  variant="outline"
                  className="text-sm"
                >
                  📋 Copy Code
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
