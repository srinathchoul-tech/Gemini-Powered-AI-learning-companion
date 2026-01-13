import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Download, CheckCircle } from 'lucide-react';
import ReactPlayer from 'react-player/youtube';

interface Module {
  id: number;
  title: string;
  duration: string;
  videoUrl: string;
  notes: string;
  downloadUrl: string;
}

interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
  image: string;
  modules: Module[];
}

export function CourseDetail() {
  const { id } = useParams();
  const courseId = useMemo(() => {
  const parsed = parseInt(id ?? "", 10);
  return isNaN(parsed) ? 1 : parsed;  // ✅ Safely fallback to 1 if NaN
}, [id]);


  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const playerRef = useRef<ReactPlayer>(null);

  const courses: Record<number, Course> = useMemo(() => ({
    1: {
      id: 1,
      title: "Machine Learning Fundamentals",
      instructor: "Dr. Sarah Chen",
      description: "Learn the fundamentals of machine learning through interactive modules and video tutorials.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800",
      modules: [
        {
          id: 1,
          title: "Intro to ML",
          duration: "12 mins",
          videoUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
          notes: "What is ML, types, and applications.",
          downloadUrl: "https://example.com/ml-module1.pdf"
        },
        {
          id: 2,
          title: "Supervised Learning",
          duration: "14 mins",
          videoUrl: "https://www.youtube.com/watch?v=5RDaM3n0Lqg",
          notes: "Regression and classification algorithms.",
          downloadUrl: "https://example.com/ml-module2.pdf"
        }
      ]
    },
    2: {
      id: 2,
      title: "Deep Learning with Python",
      instructor: "Prof. James Wilson",
      description: "Master deep learning techniques using Python and TensorFlow.",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800",
      modules: [
        {
          id: 1,
          title: "Neural Networks",
          duration: "20 mins",
          videoUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
          notes: "Basic structure of neural networks.",
          downloadUrl: "https://example.com/dl-module1.pdf"
        },
        {
          id: 2,
          title: "Backpropagation",
          duration: "18 mins",
          videoUrl: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
          notes: "Gradient descent and weight updates.",
          downloadUrl: "https://example.com/dl-module2.pdf"
        }
      ]
    },
    3: {
      id: 3,
      title: "AI: From Basics to Advanced",
      instructor: "Dr. Emily Rodriguez",
      description: "A journey through AI concepts and real-world applications.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      modules: [
        {
          id: 1,
          title: "AI Basics",
          duration: "15 mins",
          videoUrl: "https://www.youtube.com/watch?v=2ePf9rue1Ao",
          notes: "What is AI and how does it differ from ML?",
          downloadUrl: "https://example.com/ai-module1.pdf"
        },
        {
          id: 2,
          title: "AI in Practice",
          duration: "17 mins",
          videoUrl: "https://www.youtube.com/watch?v=n1ViNeWhC24",
          notes: "AI in industries like healthcare and finance.",
          downloadUrl: "https://example.com/ai-module2.pdf"
        }
      ]
    },
    4: {
      id: 4,
      title: "Big Data Analytics",
      instructor: "Prof. Michael Chang",
      description: "Learn to manage, analyze and visualize large-scale data.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      modules: [
        {
          id: 1,
          title: "Big Data Concepts",
          duration: "16 mins",
          videoUrl: "https://www.youtube.com/watch?v=j_U4ulbxIsU",
          notes: "Hadoop, Spark, and big data ecosystem.",
          downloadUrl: "https://example.com/bigdata1.pdf"
        },
        {
          id: 2,
          title: "Data Processing Tools",
          duration: "18 mins",
          videoUrl: "https://www.youtube.com/watch?v=HgzGwKwLmgM",
          notes: "Using Spark and MapReduce.",
          downloadUrl: "https://example.com/bigdata2.pdf"
        }
      ]
    },
    5: {
      id: 5,
      title: "Cybersecurity Fundamentals",
      instructor: "Dr. Lisa Johnson",
      description: "Understand cybersecurity principles, threats, and best practices.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800",
      modules: [
        {
          id: 1,
          title: "Intro to Cybersecurity",
          duration: "13 mins",
          videoUrl: "https://www.youtube.com/watch?v=inWWhr5tnEA",
          notes: "Threat types and security principles.",
          downloadUrl: "https://example.com/cyber1.pdf"
        },
        {
          id: 2,
          title: "Encryption Basics",
          duration: "15 mins",
          videoUrl: "https://www.youtube.com/watch?v=ZghMPWGXexs",
          notes: "Symmetric and asymmetric encryption.",
          downloadUrl: "https://example.com/cyber2.pdf"
        }
      ]
    },
    6: {
      id: 6,
      title: "Cloud Computing with AWS",
      instructor: "Alex Thompson",
      description: "Get started with AWS services and cloud architecture.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
      modules: [
        {
          id: 1,
          title: "AWS Overview",
          duration: "18 mins",
          videoUrl: "https://www.youtube.com/watch?v=ulprqHHWlng",
          notes: "Understanding EC2, S3, and IAM.",
          downloadUrl: "https://example.com/aws1.pdf"
        },
        {
          id: 2,
          title: "Deploying Apps on AWS",
          duration: "21 mins",
          videoUrl: "https://www.youtube.com/watch?v=Ia-UEYYR44s",
          notes: "Elastic Beanstalk and deployment basics.",
          downloadUrl: "https://example.com/aws2.pdf"
        }
      ]
    },
    7: {
      id: 7,
      title: "Python Programming Masterclass",
      instructor: "David Miller",
      description: "Become proficient in Python programming from scratch.",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
      modules: [
        {
          id: 1,
          title: "Python Basics",
          duration: "19 mins",
          videoUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
          notes: "Syntax, data types, and loops.",
          downloadUrl: "https://example.com/python1.pdf"
        },
        {
          id: 2,
          title: "Functions and Modules",
          duration: "17 mins",
          videoUrl: "https://www.youtube.com/watch?v=HGOBQPFzWKo",
          notes: "Creating reusable code with functions.",
          downloadUrl: "https://example.com/python2.pdf"
        }
      ]
    },
    8: {
      id: 8,
      title: "Java Development Essential",
      instructor: "Sarah Williams",
      description: "Kickstart your Java development career.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
      modules: [
        {
          id: 1,
          title: "Java Basics",
          duration: "25 mins",
          videoUrl: "https://www.youtube.com/watch?v=grEKMHGYyns",
          notes: "Java syntax, variables, and loops.",
          downloadUrl: "https://example.com/java-basics.pdf"
        },
        {
          id: 2,
          title: "OOP in Java",
          duration: "30 mins",
          videoUrl: "https://www.youtube.com/watch?v=8cm1x4bC610",
          notes: "Classes, objects, inheritance.",
          downloadUrl: "https://example.com/oop-java.pdf"
        }
      ]
    },
    9: {
      id: 9,
      title: "Data Structures and Algorithms",
      instructor: "Prof. Robert Lee",
      description: "Master common data structures and algorithms.",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
      modules: [
        {
          id: 1,
          title: "Arrays & Linked Lists",
          duration: "22 mins",
          videoUrl: "https://www.youtube.com/watch?v=8hly31xKli0",
          notes: "Basics of linear data structures.",
          downloadUrl: "https://example.com/dsa1.pdf"
        },
        {
          id: 2,
          title: "Sorting Algorithms",
          duration: "20 mins",
          videoUrl: "https://www.youtube.com/watch?v=PgBzjlCcFvc",
          notes: "Bubble, Merge, and Quick sort.",
          downloadUrl: "https://example.com/dsa2.pdf"
        }
      ]
    },
    10: {
      id: 10,
      title: "Data Science Fundamentals",
      instructor: "Dr. Rachel Green",
      description: "Introduction to data science and its tools.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      modules: [
        {
          id: 1,
          title: "What is Data Science?",
          duration: "14 mins",
          videoUrl: "https://www.youtube.com/watch?v=ua-CiDNNj30",
          notes: "Data science lifecycle and tools.",
          downloadUrl: "https://example.com/ds1.pdf"
        },
        {
          id: 2,
          title: "Data Analysis",
          duration: "19 mins",
          videoUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
          notes: "Analyzing datasets using pandas.",
          downloadUrl: "https://example.com/ds2.pdf"
        }
      ]
    },
    11: {
      id: 11,
      title: "Digital Marketing Strategy",
      instructor: "Emma Davis",
      description: "Build effective digital marketing strategies.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      modules: [
        {
          id: 1,
          title: "SEO Basics",
          duration: "16 mins",
          videoUrl: "https://www.youtube.com/watch?v=nU-IIXBWlS4",
          notes: "Search engine optimization strategies.",
          downloadUrl: "https://example.com/dm1.pdf"
        },
        {
          id: 2,
          title: "Content Marketing",
          duration: "18 mins",
          videoUrl: "https://www.youtube.com/watch?v=ok-plXXHlWw",
          notes: "How to create engaging content.",
          downloadUrl: "https://example.com/dm2.pdf"
        }
      ]
    },
    12: {
      id: 12,
      title: "Blockchain Development",
      instructor: "Prof. Daniel Kim",
      description: "Develop applications using blockchain technologies.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
      modules: [
        {
          id: 1,
          title: "Blockchain Basics",
          duration: "17 mins",
          videoUrl: "https://www.youtube.com/watch?v=SSo_EIwHSd4",
          notes: "What is blockchain and how it works.",
          downloadUrl: "https://example.com/bc1.pdf"
        },
        {
          id: 2,
          title: "Smart Contracts",
          duration: "21 mins",
          videoUrl: "https://www.youtube.com/watch?v=ZE2HxTmxfrI",
          notes: "Intro to Ethereum and Solidity.",
          downloadUrl: "https://example.com/bc2.pdf"
        }
      ]
    }
  }), []);

  const course = courses[courseId];

  useEffect(() => {
    const savedProgress = localStorage.getItem(`course-${courseId}-progress`);
    if (savedProgress) {
      setCompletedModules(JSON.parse(savedProgress));
    }
  }, [courseId]);

  useEffect(() => {
  if (!activeModule) return;
  const savedTime = localStorage.getItem(`course-${courseId}-module-${activeModule.id}-time`);
  setPlayedSeconds(savedTime ? parseFloat(savedTime) : 0);
}, [activeModule?.id, courseId]);  // ✅ More precise dependency


  const markModuleComplete = (moduleId: number) => {
    if (!completedModules.includes(moduleId)) {
      const updated = [...completedModules, moduleId];
      setCompletedModules(updated);
      localStorage.setItem(`course-${courseId}-progress`, JSON.stringify(updated));
    }
  };

  const handleStartModule = (module: Module) => {
    setActiveModule(module);
    markModuleComplete(module.id);
  };

  const progressPercent = course
    ? Math.round((completedModules.length / course.modules.length) * 100)
    : 0;

  const handleProgress = (state: { playedSeconds: number }) => {
    if (!activeModule) return;
    setPlayedSeconds(state.playedSeconds);
    localStorage.setItem(`course-${courseId}-module-${activeModule.id}-time`, state.playedSeconds.toString());
  };

  const handleEnded = () => {
    if (!activeModule) return;
    markModuleComplete(activeModule.id);
    localStorage.setItem(`course-${courseId}-module-${activeModule.id}-time`, "0");
  };

  if (!course) {
    return <div className="p-6 text-red-500 font-semibold">Course not found</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <img src={course.image} alt={course.title} className="w-full h-64 object-cover rounded-xl mb-6" />
        <h1 className="text-3xl font-bold text-gray-800 mb-1">{course.title}</h1>
        <p className="text-gray-600 mb-2">Instructor: {course.instructor}</p>
        <p className="text-gray-700 max-w-xl">{course.description}</p>
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="text-sm text-gray-600 mt-1">{progressPercent}% Complete</p>
        </div>
      </div>

      {activeModule && (
        <div className="bg-white p-4 rounded-xl shadow-md">
          <div className="aspect-video mb-4">
            <ReactPlayer
              ref={playerRef}
              url={activeModule.videoUrl}
              controls
              width="100%"
              height="100%"
              playing
              onProgress={handleProgress}
              onEnded={handleEnded}
              progressInterval={1000}
              config={{ youtube: { playerVars: {  } } }}
              onReady={() => {
                if (playerRef.current) {
                  playerRef.current.seekTo(playedSeconds, 'seconds');
                }
              }}
            />
          </div>
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="font-semibold text-lg mb-2">Notes</h3>
            <p className="text-gray-700 whitespace-pre-line">{activeModule.notes}</p>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Course Modules</h2>
        <div className="space-y-4">
          {course.modules.map((mod) => (
            <div key={mod.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50">
              <div className="flex items-center gap-4">
                {completedModules.includes(mod.id) ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <Play className="h-6 w-6 text-indigo-500" />
                )}
                <div>
                  <h3 className="font-medium text-gray-800">{mod.title}</h3>
                  <p className="text-sm text-gray-600">{mod.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => window.open(mod.downloadUrl, '_blank')}
                  className="text-gray-500 hover:text-indigo-600"
                  aria-label="Download notes"
                >
                  <Download className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleStartModule(mod)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {completedModules.includes(mod.id) ? "Review" : "Start"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
