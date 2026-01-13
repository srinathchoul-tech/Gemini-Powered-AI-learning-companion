import React, { useEffect, useState } from 'react';
import { BookOpen, Download, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Courses() {
  const navigate = useNavigate();

  const initialCourses = [
    {
      id: 1,
      title: "Machine Learning Fundamentals",
      instructor: "Dr. Sarah Chen",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      title: "Deep Learning with Python",
      instructor: "Prof. James Wilson",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "Artificial Intelligence: From Basics to Advanced",
      instructor: "Dr. Emily Rodriguez",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      title: "Big Data Analytics",
      instructor: "Prof. Michael Chang",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 5,
      title: "Cybersecurity Fundamentals",
      instructor: "Dr. Lisa Johnson",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 6,
      title: "Cloud Computing with AWS",
      instructor: "Alex Thompson",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 7,
      title: "Python Programming Masterclass",
      instructor: "David Miller",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 8,
      title: "Java Development Essential",
      instructor: "Sarah Williams",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 9,
      title: "Data Structures and Algorithms",
      instructor: "Prof. Robert Lee",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 10,
      title: "Data Science Fundamentals",
      instructor: "Dr. Rachel Green",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 11,
      title: "Digital Marketing Strategy",
      instructor: "Emma Davis",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 12,
      title: "Blockchain Development",
      instructor: "Prof. Daniel Kim",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=60",
    },
  ];

  const [progressData, setProgressData] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    const storedProgress = localStorage.getItem('courseProgress');
    if (storedProgress) {
      setProgressData(JSON.parse(storedProgress));
    } else {
      const initialProgress: { [key: number]: number } = {};
      initialCourses.forEach(course => {
        initialProgress[course.id] = 0;
      });
      setProgressData(initialProgress);
    }
  }, []);

  const handleDownload = (courseId: number) => {
    alert('Course materials are being downloaded...');
  };

  const handleStartCourse = (id: number) => {
    const newProgress = {
      ...progressData,
      [id]: Math.min((progressData[id] || 0) + 10, 100),
    };
    setProgressData(newProgress);
    localStorage.setItem('courseProgress', JSON.stringify(newProgress));
    navigate(`/courses/${id}`); // Navigate in same tab
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>
        <BookOpen className="h-6 w-6 text-indigo-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>

              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <span className="text-xs font-semibold inline-block text-indigo-600">Progress</span>
                  <span className="text-xs font-semibold inline-block text-indigo-600">
                    {progressData[course.id] || 0}%
                  </span>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-100">
                  <div
                    style={{ width: `${progressData[course.id] || 0}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600"
                  ></div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(course.id)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
                <button
                  onClick={() => handleStartCourse(course.id)}
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  {progressData[course.id] > 0 ? 'Continue' : 'Start'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
