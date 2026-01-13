import React from 'react';
import { BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Quizzes() {
  const quizzes = [
    {
      id: 1,
      title: "Introduction to AI",
      description: "Test your understanding of AI fundamentals, machine learning basics, and neural networks",
      questions: 10,
      timeLimit: "7 mins",
      category: "Fundamentals",
      difficulty: "Advanced"
    },
    {
      id: 2,
      title: "Machine Learning Algorithms",
      description: "Deep dive into supervised, unsupervised learning, and reinforcement learning concepts",
      questions: 10,
      timeLimit: "10 mins",
      category: "Machine Learning",
      difficulty: "Intermediate"
    },
    {
      id: 3,
      title: "Deep Learning & Neural Networks",
      description: "Advanced concepts in neural architectures, CNNs, RNNs, and transformers",
      questions: 10,
      timeLimit: "10 mins",
      category: "Deep Learning",
      difficulty: "Intermediate"
    },
    {
      id: 4,
      title: "Python for AI",
      description: "Essential Python concepts for AI/ML development",
      questions: 5,
      timeLimit: "10 mins",
      category: "Programming",
      difficulty: "Beginner"
    },
    {
      id: 5,
      title: "Data Science Fundamentals",
      description: "Statistics, data analysis, and visualization concepts",
      questions: 5,
      timeLimit: "10 mins",
      category: "Data Science",
      difficulty: "Beginner"
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Knowledge Quizzes</h1>
        <BrainCircuit className="h-6 w-6 text-indigo-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                {quiz.category}
              </span>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                quiz.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                quiz.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {quiz.difficulty}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{quiz.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{quiz.description}</p>
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>{quiz.questions} questions</span>
              <span>{quiz.timeLimit}</span>
            </div>
            <Link
              to={`/quizzes/${quiz.id}`}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors inline-block text-center"
            >
              Start Quiz
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}