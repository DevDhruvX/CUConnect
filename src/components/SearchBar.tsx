import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, X, Clock, TrendingUp, User, MessageSquare, BookOpen, Tag, Star, ArrowRight } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const searchRef = useRef(null);

  const recentSearches = [
    'System Design Interview',
    'Career Switch to Product',
    'Machine Learning Roadmap',
    'Startup Funding',
    'Remote Work Tips'
  ];

  const trendingTopics = [
    { name: 'AI/ML Career', count: 234, icon: TrendingUp },
    { name: 'System Design', count: 189, icon: BookOpen },
    { name: 'Salary Negotiation', count: 156, icon: Star },
    { name: 'Product Management', count: 143, icon: User }
  ];

  const quickSuggestions = [
    { type: 'mentor', name: 'Priya Sharma - Google SWE', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face' },
    { type: 'mentor', name: 'Arjun Patel - Microsoft PM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
    { type: 'question', name: 'How to prepare for technical interviews?' },
    { type: 'question', name: 'Best way to learn system design?' },
    { type: 'topic', name: 'Web Development' },
    { type: 'topic', name: 'Data Science' }
  ];

  const filterOptions = [
    { id: 'department', name: 'Department', options: ['Computer Science', 'MBA', 'Electronics', 'Mechanical'] },
    { id: 'experience', name: 'Experience', options: ['0-2 years', '2-5 years', '5+ years'] },
    { id: 'company', name: 'Company', options: ['Google', 'Microsoft', 'Amazon', 'Meta'] },
    { id: 'availability', name: 'Availability', options: ['Available Now', 'This Week', 'This Month'] }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsActive(false);
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFilterToggle = (filterId, option) => {
    const filterKey = `${filterId}:${option}`;
    setSelectedFilters(prev => 
      prev.includes(filterKey)
        ? prev.filter(f => f !== filterKey)
        : [...prev, filterKey]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'mentor': return User;
      case 'question': return MessageSquare;
      case 'topic': return Tag;
      default: return BookOpen;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'mentor': return 'text-green-600 bg-green-100';
      case 'question': return 'text-blue-600 bg-blue-100';
      case 'topic': return 'text-purple-600 bg-purple-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div ref={searchRef} className="relative max-w-4xl mx-auto">
      {/* Main Search Input */}
      <div className={`relative transition-all duration-300 ${isActive ? 'transform scale-105' : ''}`}>
        <div className={`flex items-center bg-white rounded-2xl border-2 transition-all duration-300 shadow-lg ${
          isActive ? 'border-blue-500 shadow-2xl shadow-blue-500/20' : 'border-slate-200 hover:border-slate-300'
        }`}>
          <div className="flex items-center pl-6 py-4">
            <Search className={`w-6 h-6 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
          </div>
          
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsActive(true)}
            placeholder="Search mentors, questions, topics, or ask anything..."
            className="flex-1 px-4 py-4 bg-transparent text-lg text-slate-800 placeholder-slate-500 focus:outline-none"
          />

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`mr-2 px-4 py-2 rounded-xl font-medium transition-all flex items-center space-x-2 ${
              selectedFilters.length > 0 || showFilters
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {selectedFilters.length > 0 && (
              <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs font-bold">
                {selectedFilters.length}
              </span>
            )}
          </button>

          {/* Clear/Search Button */}
          {query && (
            <button
              onClick={() => setQuery('')}
              className="mr-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Active Filters */}
        {selectedFilters.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-600 font-medium">Active filters:</span>
            {selectedFilters.map((filter, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
              >
                {filter.split(':')[1]}
                <button
                  onClick={() => setSelectedFilters(prev => prev.filter(f => f !== filter))}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <button
              onClick={clearFilters}
              className="text-sm text-slate-500 hover:text-slate-700 font-medium"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Search Results/Suggestions Dropdown */}
      {isActive && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl z-50 max-h-96 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 px-2">
            {[
              { id: 'all', name: 'All Results', count: '12+' },
              { id: 'mentors', name: 'Mentors', count: '5' },
              { id: 'questions', name: 'Questions', count: '7' },
              { id: 'topics', name: 'Topics', count: '3' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium transition-all relative ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {tab.name}
                <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-blue-200 text-blue-800' : 'bg-slate-200 text-slate-600'
                }`}>
                  {tab.count}
                </span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </button>
            ))}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {!query ? (
              // Empty State - Show Recent & Trending
              <div className="p-4 space-y-6">
                {/* Recent Searches */}
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <h3 className="text-sm font-medium text-slate-700">Recent Searches</h3>
                  </div>
                  <div className="space-y-2">
                    {recentSearches.slice(0, 3).map((search, index) => (
                      <button
                        key={index}
                        onClick={() => setQuery(search)}
                        className="w-full text-left px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all flex items-center justify-between group"
                      >
                        <span>{search}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trending Topics */}
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-slate-400" />
                    <h3 className="text-sm font-medium text-slate-700">Trending Topics</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {trendingTopics.map((topic, index) => (
                      <button
                        key={index}
                        onClick={() => setQuery(topic.name)}
                        className="flex items-center space-x-2 p-3 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-blue-50 hover:to-blue-100 rounded-xl transition-all group"
                      >
                        <topic.icon className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
                        <div className="text-left">
                          <p className="text-sm font-medium text-slate-700 group-hover:text-blue-700">
                            {topic.name}
                          </p>
                          <p className="text-xs text-slate-500">{topic.count} discussions</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Search Results
              <div className="p-4">
                <div className="space-y-2">
                  {quickSuggestions
                    .filter(suggestion => 
                      activeTab === 'all' || suggestion.type === activeTab.slice(0, -1)
                    )
                    .map((suggestion, index) => {
                      const Icon = getTypeIcon(suggestion.type);
                      return (
                        <button
                          key={index}
                          className="w-full flex items-center space-x-3 p-3 hover:bg-slate-50 rounded-xl transition-all group"
                        >
                          {suggestion.avatar ? (
                            <img
                              src={suggestion.avatar}
                              alt=""
                              className="w-10 h-10 rounded-xl object-cover"
                            />
                          ) : (
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getTypeColor(suggestion.type)}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                          )}
                          
                          <div className="flex-1 text-left">
                            <p className="font-medium text-slate-800 group-hover:text-blue-700">
                              {suggestion.name}
                            </p>
                            <p className="text-sm text-slate-500 capitalize">{suggestion.type}</p>
                          </div>
                          
                          <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          {/* Quick Action Footer */}
          <div className="border-t border-slate-200 p-3 bg-slate-50">
            <button className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              <span>Ask a new question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl z-40 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Filter Results</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filterOptions.map((filter) => (
              <div key={filter.id}>
                <h4 className="font-medium text-slate-700 mb-3">{filter.name}</h4>
                <div className="space-y-2">
                  {filter.options.map((option) => {
                    const filterKey = `${filter.id}:${option}`;
                    const isSelected = selectedFilters.includes(filterKey);
                    
                    return (
                      <label
                        key={option}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleFilterToggle(filter.id, option)}
                          className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-600">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium"
            >
              Clear All
            </button>
            <div className="space-x-3">
              <button
                onClick={() => setShowFilters(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}