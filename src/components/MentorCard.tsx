import React, { useState } from 'react';
import { 
  Star, MessageSquare, Calendar, Clock, MapPin, Briefcase, 
  Heart, BookOpen, Users, Award, ChevronRight, Video, 
  Phone, Coffee, CheckCircle, Shield, Zap, Target
} from 'lucide-react';

export default function MentorCard({ mentor }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Default mentor data if none provided
  const defaultMentor = {
    id: 1,
    name: "Priya Sharma",
    role: "Senior Software Engineer",
    company: "Google",
    department: "Computer Science",
    graduationYear: "2019",
    location: "Bangalore, India",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=200&fit=crop",
    rating: 4.9,
    reviewCount: 47,
    sessionsCompleted: 156,
    responseTime: "< 2 hours",
    hourlyRate: 2500,
    availability: "Available this week",
    status: "online",
    specializations: ["System Design", "Career Guidance", "Technical Interviews", "Full Stack Development"],
    skills: ["React", "Node.js", "Python", "System Design", "Leadership", "Mentoring"],
    bio: "Passionate software engineer with 5+ years of experience at Google. I love helping students transition from college to tech careers and specialize in system design interviews.",
    achievements: [
      { title: "Top Performer", description: "Google 2023", icon: Award },
      { title: "Mentor of the Month", description: "CUConnect", icon: Star },
      { title: "500+ Lives Impacted", description: "Career guidance", icon: Users }
    ],
    sessionTypes: [
      { type: "Quick Chat", duration: "15 min", price: "Free", icon: MessageSquare, popular: false },
      { type: "Career Guidance", duration: "45 min", price: "₹1,500", icon: Target, popular: true },
      { type: "Mock Interview", duration: "60 min", price: "₹2,000", icon: Video, popular: false },
      { type: "Code Review", duration: "30 min", price: "₹1,000", icon: BookOpen, popular: false }
    ],
    languages: ["English", "Hindi", "Gujarati"],
    timezone: "IST (GMT+5:30)"
  };

  const mentorData = mentor || defaultMentor;

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return 'Online now';
      case 'busy': return 'In a session';
      case 'away': return 'Away';
      default: return 'Offline';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200/60 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      {/* Cover Image */}
      <div className="relative h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
        <div className="absolute inset-0 bg-black/20"></div>
        <img 
          src={mentorData.coverImage} 
          alt="Cover" 
          className="w-full h-full object-cover mix-blend-overlay"
        />
        
        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 p-2.5 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all"
        >
          <Heart 
            className={`w-5 h-5 transition-all ${
              isLiked ? 'text-red-500 fill-current' : 'text-white'
            }`} 
          />
        </button>

        {/* Verified Badge */}
        <div className="absolute top-4 left-4 flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
          <Shield className="w-4 h-4 text-white" />
          <span className="text-white text-xs font-medium">Verified</span>
        </div>
      </div>

      {/* Profile Section */}
      <div className="relative px-6 pb-6">
        {/* Avatar */}
        <div className="relative -mt-12 mb-4">
          <div className="relative inline-block">
            <img
              src={mentorData.avatar}
              alt={mentorData.name}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-xl"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 ${getStatusColor(mentorData.status)} rounded-full border-3 border-white shadow-lg`}></div>
          </div>
        </div>

        {/* Header Info */}
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">{mentorData.name}</h3>
              <p className="text-slate-600 font-medium">{mentorData.role}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 text-sm">{mentorData.company}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 text-sm">{mentorData.graduationYear} Grad</span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center space-x-1 mb-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-slate-800 font-semibold">{mentorData.rating}</span>
                <span className="text-slate-500 text-sm">({mentorData.reviewCount})</span>
              </div>
              <p className="text-xs text-slate-500">{mentorData.sessionsCompleted} sessions</p>
            </div>
          </div>

          {/* Status & Location */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 ${getStatusColor(mentorData.status)} rounded-full`}></div>
                <span className="text-slate-600">{getStatusText(mentorData.status)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">{mentorData.location}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">Responds in {mentorData.responseTime}</span>
            </div>
          </div>
        </div>

        {/* Specializations */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {mentorData.specializations.slice(0, 3).map((spec, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm font-medium rounded-lg border border-blue-200/50"
              >
                {spec}
              </span>
            ))}
            {mentorData.specializations.length > 3 && (
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg">
                +{mentorData.specializations.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4 py-3 px-3 bg-slate-50 rounded-2xl">
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{mentorData.sessionsCompleted}</p>
            <p className="text-xs text-slate-600">Sessions</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{mentorData.rating}</p>
            <p className="text-xs text-slate-600">Rating</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{mentorData.responseTime}</p>
            <p className="text-xs text-slate-600">Response</p>
          </div>
        </div>

        {/* Expandable Section */}
        {isExpanded && (
          <div className="space-y-4 mb-4 animate-in slide-in-from-top-2 duration-300">
            {/* Bio */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-2">About</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{mentorData.bio}</p>
            </div>

            {/* Skills */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-2">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {mentorData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-2">Achievements</h4>
              <div className="space-y-2">
                {mentorData.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-slate-50 rounded-lg">
                    <div className="p-1.5 bg-yellow-100 rounded-lg">
                      <achievement.icon className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{achievement.title}</p>
                      <p className="text-xs text-slate-600">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Session Types */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-3">Session Types</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {mentorData.sessionTypes.map((session, index) => (
                  <div
                    key={index}
                    className={`relative p-3 border rounded-xl transition-all hover:shadow-md ${
                      session.popular
                        ? 'border-blue-200 bg-blue-50/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {session.popular && (
                      <div className="absolute -top-2 left-3 px-2 py-0.5 bg-blue-600 text-white text-xs font-medium rounded-full">
                        Popular
                      </div>
                    )}
                    <div className="flex items-center space-x-2 mb-1">
                      <session.icon className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-slate-800">{session.type}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">{session.duration}</span>
                      <span className="font-semibold text-slate-800">{session.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center space-x-2"
          >
            <span>{isExpanded ? 'Show Less' : 'View Details'}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
          </button>
          
          <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2">
            <MessageSquare className="w-4 h-4" />
            <span>Connect</span>
          </button>
        </div>

        {/* Quick Action Row */}
        <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-slate-200">
          <button className="flex flex-col items-center space-y-1 p-2 text-slate-600 hover:text-blue-600 transition-colors">
            <Video className="w-5 h-5" />
            <span className="text-xs font-medium">Video Call</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2 text-slate-600 hover:text-green-600 transition-colors">
            <Phone className="w-5 h-5" />
            <span className="text-xs font-medium">Voice Call</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2 text-slate-600 hover:text-orange-600 transition-colors">
            <Coffee className="w-5 h-5" />
            <span className="text-xs font-medium">Coffee Chat</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2 text-slate-600 hover:text-purple-600 transition-colors">
            <Calendar className="w-5 h-5" />
            <span className="text-xs font-medium">Schedule</span>
          </button>
        </div>
      </div>
    </div>
  );
}