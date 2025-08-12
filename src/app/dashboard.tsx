import React from 'react';
import Link from "next/link"; 
import { 
  MessageSquare, 
  Users, 
  BookOpen, 
  TrendingUp,
  Star,
  Calendar,
  Award,
  ArrowRight,
  Plus,
  Search
} from 'lucide-react';

const DashboardPage = () => {
  const user = { name: "Dhruv Choudhary", role: "student" }; 

  const recentQuestions = [
    {
      id: 1,
      title: 'How to prepare for technical interviews at FAANG companies?',
      category: 'Career',
      mentor: 'Sarah Johnson',
      status: 'answered',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      title: 'Best practices for machine learning project documentation?',
      category: 'Academic',
      mentor: 'Dr. Alex Chen',
      status: 'pending',
      timestamp: '1 day ago'
    },
    {
      id: 3,
      title: 'Transitioning from academia to industry - tips needed',
      category: 'Career',
      mentor: 'Michael Rodriguez',
      status: 'answered',
      timestamp: '3 days ago'
    }
  ];

  const recommendedMentors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      title: 'Senior Software Engineer at Google',
      department: 'Computer Science',
      rating: 4.9,
      sessions: 150,
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Machine Learning', 'System Design', 'Career Growth']
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Product Manager at Microsoft',
      department: 'Business Administration',
      rating: 4.8,
      sessions: 120,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Product Strategy', 'Leadership', 'Tech Business']
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      title: 'Research Scientist at Meta',
      department: 'Computer Science',
      rating: 5.0,
      sessions: 200,
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['AI Research', 'Deep Learning', 'Publications']
    }
  ];

  const stats = [
    { label: 'Questions Asked', value: user?.role === 'student' ? '12' : '0', icon: MessageSquare, color: 'from-blue-500 to-cyan-500' },
    { label: 'Mentorship Sessions', value: user?.role === 'student' ? '8' : '45', icon: Users, color: 'from-green-500 to-emerald-500' },
    { label: 'Knowledge Shared', value: user?.role === 'student' ? '3' : '28', icon: BookOpen, color: 'from-purple-500 to-violet-500' },
    { label: 'Growth Score', value: user?.role === 'student' ? '85' : '96', icon: TrendingUp, color: 'from-pink-500 to-rose-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, {user?.name.split(' ')[0]}! 👋
              </h1>
              <p className="text-lg opacity-90 mb-6">
                {user?.role === 'student' 
                  ? 'Ready to connect with amazing mentors and grow your skills?'
                  : 'Ready to inspire and guide the next generation of learners?'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/ask-question"
                  className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 flex items-center space-x-2 w-fit"
                >
                  <Plus size={20} />
                  <span>Ask a Question</span>
                </Link>
                <Link
                  href="/search"
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-200 flex items-center space-x-2 w-fit"
                >
                  <Search size={20} />
                  <span>Find Mentors</span>
                </Link>
              </div>
            </div>
            
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Questions */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Questions</h2>
              <Link href="/knowledge-base" className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center space-x-1">
                <span>View All</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentQuestions.map((question) => (
                <div key={question.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900 line-clamp-2 flex-1">{question.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 ${
                      question.status === 'answered' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {question.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="bg-gray-100 px-2 py-1 rounded-full">{question.category}</span>
                    <div className="flex items-center space-x-2">
                      <span>by {question.mentor}</span>
                      <span>•</span>
                      <span>{question.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Mentors */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {user?.role === 'student' ? 'Recommended Mentors' : 'Top Mentors'}
              </h2>
              <Link href="/search" className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center space-x-1">
                <span>View All</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recommendedMentors.map((mentor) => (
                <Link
                  key={mentor.id}
                  href={`/mentor/${mentor.id}`}
                  className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">{mentor.name}</h3>
                    <p className="text-sm text-gray-600 truncate">{mentor.title}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        <Star size={14} className="text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{mentor.rating}</span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{mentor.sessions} sessions</span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: 'Schedule Session', 
                description: 'Book time with a mentor',
                icon: Calendar,
                color: 'from-blue-500 to-cyan-500',
                link: '/search'
              },
              { 
                title: 'Browse Knowledge', 
                description: 'Explore Q&A database',
                icon: BookOpen,
                color: 'from-green-500 to-emerald-500',
                link: '/knowledge-base'
              },
              { 
                title: 'Join Chat', 
                description: 'Continue conversations',
                icon: MessageSquare,
                color: 'from-purple-500 to-violet-500',
                link: '/chat'
              },
              { 
                title: 'View Achievements', 
                description: 'Track your progress',
                icon: Award,
                color: 'from-pink-500 to-rose-500',
                link: '/profile'
              }
            ].map((action, index) => (
              <Link
                key={index}
                href={action.link}
                className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <action.icon size={24} className="text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;