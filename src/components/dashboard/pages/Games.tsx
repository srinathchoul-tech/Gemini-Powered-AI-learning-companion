import React from 'react';
import { Gamepad } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Games() {
  const games = [
    {
      id: "memory-match",
      title: "Memory Match: AI Concepts",
      description: "Test your memory and match AI concepts in this fun game",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&auto=format&fit=crop&q=60",
      difficulty: "Beginner"
    },
    {
      id: "neural-network-puzzle",
      title: "Neural Network Puzzle",
      description: "Build and train neural networks in this engaging puzzle game",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60",
      difficulty: "Intermediate"
    },
    {
      id: "python-quest",
      title: "Python Quest: Code & Conquer",
      description: "Solve Python coding puzzles to defeat monsters and explore a magical world.",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop&q=60",
      difficulty: "Beginner"
    },
    {
      id: "blockchain-builder",
      title: "Blockchain Builder",
      description: "Learn blockchain basics by building and validating your own chain.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=60",
      difficulty: "Intermediate"
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Learning Games</h1>
        <Gamepad className="h-6 w-6 text-indigo-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <div key={game.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <img src={game.image} alt={game.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{game.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  game.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                  game.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {game.difficulty}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">{game.description}</p>
              <Link
                to={`/game/${game.id}`}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors inline-block text-center"
              >
                Play Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
