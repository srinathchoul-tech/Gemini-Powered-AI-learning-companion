import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  type: 'multiple-choice' | 'true-false' | 'coding';
  code?: string;
}

interface Quiz {
  id: number;
  title: string;
  description: string;
  questions: Question[];
  timeLimitSeconds: number;
}

// Replace this with your data fetching or import
const quizzes: Record<string, Quiz> = {
  1: {
      id: 1,
      title: "Introduction to AI",
      description:
        "Test your understanding of AI fundamentals, machine learning basics, and neural networks.",
      timeLimitSeconds: 420, 
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "Which of the following best describes Artificial Intelligence?",
          options: [
            "A type of computer hardware",
            "The simulation of human intelligence by machines",
            "A specific programming language",
            "A database management system",
          ],
          correctAnswer: 1,
          explanation:
            "AI refers to the simulation of human intelligence in machines programmed to think and learn like humans.",
        },
        {
          id: 2,
          type: "true-false",
          question: "Machine Learning is a subset of Artificial Intelligence.",
          options: ["True", "False"],
          correctAnswer: 0,
          explanation:
            "Machine Learning is indeed a subset of AI that focuses on the ability of machines to learn from data without explicit programming.",
        },
        {
          id: 3,
          type: "coding",
          question: "What would be the output of this Python code?",
          code: `
def predict(x):
    return 2 * x + 1

print(predict(5))
          `,
          options: ["10", "11", "12", "15"],
          correctAnswer: 1,
          explanation:
            "The function multiplies x (5) by 2 and adds 1, resulting in 11.",
        },
        {
          id: 4,
          type: "multiple-choice",
          question: "What is a neural network?",
          options: [
            "A database system",
            "A type of hardware chip",
            "A model inspired by the human brain",
            "A programming language",
          ],
          correctAnswer: 2,
          explanation:
            "Neural networks are computational models inspired by the human brain structure.",
        },
        {
          id: 5,
          type: "multiple-choice",
          question: "Which is NOT a common application of AI?",
          options: ["Image recognition", "Voice assistants", "Traditional databases", "Autonomous vehicles"],
          correctAnswer: 2,
          explanation:
            "Traditional databases are not an AI application but a data storage technology.",
        },
        {
          id: 6,
          type: "true-false",
          question: "AI systems can learn without human intervention.",
          options: ["True", "False"],
          correctAnswer: 0,
          explanation:
            "Many AI systems, especially in machine learning, can learn patterns from data without explicit human programming.",
        },
        {
          id: 7,
          type: "multiple-choice",
          question: "What does 'supervised learning' require?",
          options: [
            "Labeled data",
            "Unlabeled data",
            "No data",
            "Random guessing",
          ],
          correctAnswer: 0,
          explanation:
            "Supervised learning requires labeled datasets for training.",
        },
        {
          id: 8,
          type: "multiple-choice",
          question: "Which AI branch deals with reasoning and decision making?",
          options: ["Natural Language Processing", "Computer Vision", "Expert Systems", "Robotics"],
          correctAnswer: 2,
          explanation:
            "Expert systems are AI systems designed to reason and make decisions.",
        },
        {
          id: 9,
          type: "true-false",
          question: "AI and Machine Learning are exactly the same.",
          options: ["True", "False"],
          correctAnswer: 1,
          explanation:
            "Machine Learning is a subset of AI, but AI is a broader concept.",
        },
        {
          id: 10,
          type: "multiple-choice",
          question: "What is the main goal of AI?",
          options: [
            "To build faster computers",
            "To simulate human intelligence",
            "To store big data",
            "To create websites",
          ],
          correctAnswer: 1,
          explanation:
            "AI aims to simulate human intelligence in machines.",
        },
      ],
    },

    2: {
      id: 2,
      title: "Machine Learning Algorithms",
      description:
        "Deep dive into supervised, unsupervised learning, and reinforcement learning concepts.",
      timeLimitSeconds: 600,
        questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "Which of the following is NOT a type of machine learning?",
          options: [
            "Supervised Learning",
            "Reinforcement Learning",
            "Predictive Learning",
            "Unsupervised Learning",
          ],
          correctAnswer: 2,
          explanation:
            "'Predictive Learning' is not a standard category; the main types are supervised, unsupervised, and reinforcement learning.",
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "What is the main goal of a loss function in machine learning?",
          options: [
            "To increase model complexity",
            "To measure prediction errors",
            "To store training data",
            "To visualize results",
          ],
          correctAnswer: 1,
          explanation:
            "A loss function measures how well the model's predictions match actual values.",
        },
        {
          id: 3,
          type: "coding",
          question: "What's wrong with this Python code for training a model?",
          code: `
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y)
model.fit(X_test, y_test)
          `,
          options: [
            "The split function is incorrect",
            "Training on test data instead of training data",
            "Missing random state parameter",
            "Wrong import statement",
          ],
          correctAnswer: 1,
          explanation:
            "The model is being trained on test data instead of training data.",
        },
        {
          id: 4,
          type: "multiple-choice",
          question: "Which algorithm is used for classification?",
          options: [
            "Linear Regression",
            "Logistic Regression",
            "K-Means Clustering",
            "PCA",
          ],
          correctAnswer: 1,
          explanation:
            "Logistic Regression is used for classification tasks.",
        },
        {
          id: 5,
          type: "multiple-choice",
          question: "What is overfitting?",
          options: [
            "When model performs well on training but poorly on test data",
            "When model performs poorly on training data",
            "When model is too simple",
            "When model has perfect accuracy",
          ],
          correctAnswer: 0,
          explanation:
            "Overfitting means the model memorizes training data but fails to generalize.",
        },
        {
          id: 6,
          type: "multiple-choice",
          question: "Which technique helps reduce overfitting?",
          options: [
            "Increasing model complexity",
            "Adding dropout layers",
            "Removing training data",
            "Ignoring validation data",
          ],
          correctAnswer: 1,
          explanation:
            "Dropout is a regularization technique to prevent overfitting.",
        },
        {
          id: 7,
          type: "multiple-choice",
          question: "Which is a common unsupervised learning algorithm?",
          options: [
            "Decision Trees",
            "K-Means Clustering",
            "Naive Bayes",
            "Support Vector Machines",
          ],
          correctAnswer: 1,
          explanation:
            "K-Means Clustering groups data without labeled outcomes.",
        },
        {
          id: 8,
          type: "true-false",
          question: "Reinforcement Learning uses rewards and punishments.",
          options: ["True", "False"],
          correctAnswer: 0,
          explanation:
            "Reinforcement Learning trains agents based on reward feedback.",
        },
        {
          id: 9,
          type: "multiple-choice",
          question: "What is feature scaling?",
          options: [
            "Removing irrelevant features",
            "Normalizing data range",
            "Encoding categorical variables",
            "Splitting data into train/test sets",
          ],
          correctAnswer: 1,
          explanation:
            "Feature scaling normalizes data for better model performance.",
        },
        {
          id: 10,
          type: "multiple-choice",
          question: "What does PCA stand for?",
          options: [
            "Principal Component Analysis",
            "Partial Component Algorithm",
            "Primary Classification Approach",
            "Predictive Clustering Analysis",
          ],
          correctAnswer: 0,
          explanation:
            "PCA is a dimensionality reduction technique.",
        },
      ],
    },

    3: {
      id: 3,
      title: "Deep Learning & Neural Networks",
      description:
        "Advanced concepts in neural architectures, CNNs, RNNs, and transformers.",
      timeLimitSeconds: 600,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "What does CNN stand for?",
          options: [
            "Convolutional Neural Network",
            "Computer Neural Network",
            "Connected Network",
            "Convolutional Node Net",
          ],
          correctAnswer: 0,
          explanation:
            "CNNs are specialized for processing grid-like data such as images.",
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "What is the main use of RNNs?",
          options: [
            "Image recognition",
            "Sequential data processing",
            "Dimensionality reduction",
            "Clustering data",
          ],
          correctAnswer: 1,
          explanation:
            "RNNs are designed to handle sequential data like text or time series.",
        },
        {
          id: 3,
          type: "multiple-choice",
          question: "What problem do transformers solve?",
          options: [
            "Vanishing gradients in RNNs",
            "Image classification",
            "Data clustering",
            "Dimensionality reduction",
          ],
          correctAnswer: 0,
          explanation:
            "Transformers use attention mechanisms to improve sequence modeling.",
        },
        {
          id: 4,
          type: "coding",
          question: "What does this PyTorch code snippet do?",
          code: `
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(10, 5),
    nn.ReLU(),
    nn.Linear(5, 2)
)
print(model)
          `,
          options: [
            "Creates a linear regression model",
            "Creates a simple feedforward neural network",
            "Defines a convolutional layer",
            "Defines an RNN",
          ],
          correctAnswer: 1,
          explanation:
            "The code defines a simple feedforward neural network with two linear layers.",
        },
        {
          id: 5,
          type: "multiple-choice",
          question: "What is dropout used for in neural networks?",
          options: [
            "Increase training speed",
            "Prevent overfitting",
            "Add more neurons",
            "Normalize input data",
          ],
          correctAnswer: 1,
          explanation:
            "Dropout randomly disables neurons to reduce overfitting.",
        },
        {
          id: 6,
          type: "multiple-choice",
          question: "Which activation function outputs values between 0 and 1?",
          options: ["ReLU", "Sigmoid", "Tanh", "Softmax"],
          correctAnswer: 1,
          explanation:
            "Sigmoid outputs values in the range [0,1].",
        },
        {
          id: 7,
          type: "multiple-choice",
          question: "What is backpropagation used for?",
          options: [
            "Initializing weights",
            "Optimizing model parameters",
            "Loading data",
            "Normalizing inputs",
          ],
          correctAnswer: 1,
          explanation:
            "Backpropagation computes gradients to update weights during training.",
        },
        {
          id: 8,
          type: "multiple-choice",
          question: "What type of layer is commonly used in CNNs?",
          options: [
            "Fully connected",
            "Convolutional",
            "Recurrent",
            "Pooling",
          ],
          correctAnswer: 1,
          explanation:
            "Convolutional layers extract spatial features from images.",
        },
        {
          id: 9,
          type: "multiple-choice",
          question: "Which optimizer is often used in deep learning?",
          options: ["SGD", "Adam", "RMSProp", "All of the above"],
          correctAnswer: 3,
          explanation:
            "SGD, Adam, and RMSProp are all popular optimizers.",
        },
        {
          id: 10,
          type: "true-false",
          question: "Transformers use self-attention mechanisms.",
          options: ["True", "False"],
          correctAnswer: 0,
          explanation:
            "Self-attention allows transformers to weigh input parts differently.",
        },
      ],
    },

    4: {
      id: 4,
      title: "Python for AI",
      description: "Essential Python concepts for AI/ML development.",
      timeLimitSeconds: 600,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "Which of these is a Python data structure?",
          options: ["Array", "List", "Tuple", "Both List and Tuple"],
          correctAnswer: 3,
          explanation:
            "Both lists and tuples are built-in Python data structures.",
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "What is the output of: print(2 ** 3)?",
          options: ["6", "8", "9", "5"],
          correctAnswer: 1,
          explanation:
            "2 raised to the power 3 equals 8.",
        },
        {
          id: 3,
          type: "multiple-choice",
          question: "How do you define a function in Python?",
          options: [
            "function myFunc():",
            "def myFunc():",
            "func myFunc():",
            "define myFunc():",
          ],
          correctAnswer: 1,
          explanation:
            "Functions are defined with 'def' keyword in Python.",
        },
        {
          id: 4,
          type: "multiple-choice",
          question: "Which library is commonly used for numerical computing?",
          options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
          correctAnswer: 0,
          explanation:
            "NumPy provides support for arrays and mathematical functions.",
        },
        {
          id: 5,
          type: "coding",
          question: "What does this code output?",
          code: `
for i in range(3):
    print(i)
          `,
          options: ["0 1 2", "1 2 3", "3 2 1", "Error"],
          correctAnswer: 0,
          explanation:
            "The loop prints numbers 0 to 2.",
        },
      ],
    },

    5: {
      id: 5,
      title: "Data Science Fundamentals",
      description:
        "Statistics, data analysis, and visualization concepts.",
      timeLimitSeconds: 600,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "What does 'mean' represent in statistics?",
          options: [
            "Most frequent value",
            "Middle value",
            "Average value",
            "Range of values",
          ],
          correctAnswer: 2,
          explanation:
            "Mean is the arithmetic average of values.",
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "Which plot shows data distribution?",
          options: ["Histogram", "Scatter plot", "Line chart", "Pie chart"],
          correctAnswer: 0,
          explanation:
            "Histograms show frequency distribution of data.",
        },
        {
          id: 3,
          type: "multiple-choice",
          question: "What is correlation?",
          options: [
            "A measure of relationship between two variables",
            "A data sorting method",
            "A clustering technique",
            "A programming language",
          ],
          correctAnswer: 0,
          explanation:
            "Correlation quantifies the strength and direction of association between variables.",
        },
        {
          id: 4,
          type: "multiple-choice",
          question: "Which library is commonly used for data visualization in Python?",
          options: ["Matplotlib", "Seaborn", "NumPy", "Both Matplotlib and Seaborn"],
          correctAnswer: 3,
          explanation:
            "Both Matplotlib and Seaborn are used for data visualization.",
        },
        {
          id: 5,
          type: "coding",
          question: "What does this code output?",
          code: `
import numpy as np
data = np.array([1, 2, 3, 4, 5])
print(np.mean(data))
          `,
          options: ["3", "2", "4", "5"],
          correctAnswer: 0,
          explanation:
            "The mean of [1,2,3,4,5] is 3.",
        },
      ],
    },


};

export function QuizDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const quizId = parseInt(id || "1");
  const currentQuiz = quizzes[quizId];
  const questions = currentQuiz?.questions || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(currentQuiz?.timeLimitSeconds || 900);

  useEffect(() => {
    if (!currentQuiz) {
      navigate('/quizzes');
      return;
    }

    setTimeLeft(currentQuiz.timeLimitSeconds);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowResults(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuiz, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer !== null && questions.length > 0) {
      if (selectedAnswer === questions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }
      setAnswers([...answers, selectedAnswer]);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResults(false);
    setAnswers([]);
    setTimeLeft(currentQuiz.timeLimitSeconds);
  };

  if (!currentQuiz) {
    return <div className="p-8 text-center text-red-500">Quiz not found.</div>;
  }

  if (questions.length === 0) {
    return <div className="p-8 text-center text-gray-500">No questions available for this quiz.</div>;
  }

  if (showResults) {
    const percentage = (score / questions.length) * 100;
    const feedback = percentage >= 80 ? "Excellent work!" :
                     percentage >= 60 ? "Good job! Keep practicing." :
                     "You might want to review the material and try again.";

    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quiz Results</h2>
          <div className="text-center mb-6">
            <p className="text-4xl font-bold text-indigo-600 mb-2">
              {score} / {questions.length}
            </p>
            <p className="text-gray-600">{percentage}% Correct</p>
            <p className="mt-4 text-gray-700">{feedback}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleRetry}
              className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => navigate('/quizzes')}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back to Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{currentQuiz.title}</h2>
            <p className="text-gray-600">Question {currentQuestion + 1} of {questions.length}</p>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="h-5 w-5 mr-2" />
            <span>Time remaining: {formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-lg text-gray-800 mb-4">{questions[currentQuestion].question}</p>

          {questions[currentQuestion].code && (
            <pre className="bg-gray-100 p-4 rounded-lg mb-4 overflow-x-auto">
              <code>{questions[currentQuestion].code}</code>
            </pre>
          )}

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedAnswer === index
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-600 hover:bg-indigo-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className={`w-full py-3 px-4 rounded-lg transition-colors ${
            selectedAnswer === null
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}
