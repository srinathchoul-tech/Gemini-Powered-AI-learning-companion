import React from 'react';
import { BarChart3, Clock, Book, Award } from 'lucide-react';

export function Progress() {
  const stats = [
    { label: 'Hours Spent', value: '45', icon: Clock },
    { label: 'Courses Completed', value: '3', icon: Book },
    { label: 'Certifications', value: '2', icon: Award },
  ];

  const weeklyProgress = [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 3 },
    { day: 'Wed', hours: 1 },
    { day: 'Thu', hours: 4 },
    { day: 'Fri', hours: 2 },
    { day: 'Sat', hours: 3 },
    { day: 'Sun', hours: 1 },
  ];

  const maxHours = Math.max(...weeklyProgress.map(day => day.hours));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Learning Progress</h1>
        <BarChart3 className="h-6 w-6 text-indigo-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <stat.icon className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Weekly Activity</h2>
        <div className="flex items-end justify-between h-48 gap-2">
          {weeklyProgress.map((day) => (
            <div key={day.day} className="flex flex-col items-center flex-1">
              <div className="w-full bg-indigo-600 rounded-t transition-all duration-300"
                style={{ 
                  height: `${(day.hours / maxHours) * 100}%`,
                  minHeight: '20px'
                }}>
              </div>
              <div className="flex flex-col items-center mt-2">
                <span className="text-sm font-medium text-gray-600">{day.day}</span>
                <span className="text-xs text-gray-500">{day.hours}h</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}