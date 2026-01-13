import React from 'react';
import { Trophy, Star, Target, Zap } from 'lucide-react';

export function Achievements() {
  const achievements = [
    {
      id: 1,
      title: "Quick Learner",
      description: "Completed 5 courses in a month",
      icon: Zap,
      earned: true,
    },
    {
      id: 2,
      title: "Perfect Score",
      description: "Achieved 100% in a course assessment",
      icon: Star,
      earned: true,
    },
    {
      id: 3,
      title: "Consistent Learner",
      description: "Maintained a 30-day learning streak",
      icon: Target,
      earned: false,
    }
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Achievements</h1>
        <Trophy className="h-6 w-6 text-indigo-600" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`bg-white rounded-lg p-6 shadow-sm ${
              achievement.earned ? 'border-2 border-indigo-600' : 'opacity-50'
            }`}
          >
            <div className="flex items-center justify-center mb-4">
              <div className={`p-3 rounded-full ${
                achievement.earned ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <achievement.icon className="h-8 w-8" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-center text-gray-800 mb-2">
              {achievement.title}
            </h3>
            <p className="text-sm text-center text-gray-600">
              {achievement.description}
            </p>
            <div className="mt-4 text-center">
              <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                achievement.earned
                  ? 'bg-green-100 text-green-600'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {achievement.earned ? 'Earned' : 'Locked'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}