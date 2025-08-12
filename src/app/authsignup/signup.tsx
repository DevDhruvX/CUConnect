import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, ArrowRight, Github, Chrome, Shield, CheckCircle, Building } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    rollNumber: '',
    department: '',
    year: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  const departments = [
    'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Chemical', 
    'MBA', 'Economics', 'Physics', 'Mathematics', 'Biology'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Alumni'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignup = async () => {
    setIsLoading(true);
    // Simulate signup process
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-800 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-lg">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl mb-4">
              <span className="text-white font-bold text-2xl">CU</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Join CUConnect</h1>
            <p className="text-white/70">Connect with mentors and build your network</p>
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= 1 ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white/50'
              }`}>
                1
              </div>
              <div className={`w-8 h-1 rounded-full transition-all ${
                step >= 2 ? 'bg-emerald-500' : 'bg-white/20'
              }`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= 2 ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white/50'
              }`}>
                2
              </div>
            </div>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <p className="text-white/90 text-sm font-medium mb-3">I am a:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleInputChange('role', 'student')}
                className={`p-4 rounded-2xl border transition-all flex items-center space-x-3 ${
                  formData.role === 'student'
                    ? 'bg-emerald-500/20 border-emerald-400 text-white'
                    : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
                }`}
              >
                <GraduationCap className="w-5 h-5" />
                <span className="font-medium">Student</span>
              </button>
              <button
                onClick={() => handleInputChange('role', 'alumni')}
                className={`p-4 rounded-2xl border transition-all flex items-center space-x-3 ${
                  formData.role === 'alumni'
                    ? 'bg-emerald-500/20 border-emerald-400 text-white'
                    : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
                }`}
              >
                <Building className="w-5 h-5" />
                <span className="font-medium">Alumni</span>
              </button>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-4 h-5 w-5 text-white/50" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">College Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-4 h-5 w-5 text-white/50" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                    placeholder="your.email@college.edu"
                  />
                </div>
              </div>

              {/* Roll Number */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">
                  {formData.role === 'student' ? 'Roll Number' : 'Employee/Alumni ID'}
                </label>
                <div className="relative">
                  <Shield className="absolute left-4 top-4 h-5 w-5 text-white/50" />
                  <input
                    type="text"
                    value={formData.rollNumber}
                    onChange={(e) => handleInputChange('rollNumber', e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                    placeholder={formData.role === 'student' ? 'Enter roll number' : 'Enter ID number'}
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!formData.fullName || !formData.email || !formData.rollNumber}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              {/* Department */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                >
                  <option value="" className="bg-slate-800">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept} className="bg-slate-800">{dept}</option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">
                  {formData.role === 'student' ? 'Current Year' : 'Graduation Year'}
                </label>
                <select
                  value={formData.year}
                  onChange={(e) => handleInputChange('year', e.target.value)}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                >
                  <option value="" className="bg-slate-800">Select Year</option>
                  {years.map(year => (
                    <option key={year} value={year} className="bg-slate-800">{year}</option>
                  ))}
                </select>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 h-5 w-5 text-white/50" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full pl-12 pr-12 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                    placeholder="Create password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-white/50 hover:text-white/70" />
                    ) : (
                      <Eye className="h-5 w-5 text-white/50 hover:text-white/70" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 h-5 w-5 text-white/50" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full pl-12 pr-12 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent backdrop-blur-sm transition-all"
                    placeholder="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-4"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5 text-white/50 hover:text-white/70" />
                    ) : (
                      <Eye className="h-5 w-5 text-white/50 hover:text-white/70" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-white/10 border border-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all hover:bg-white/20"
                >
                  Back
                </button>
                <button
                  onClick={handleSignup}
                  disabled={isLoading || !formData.department || !formData.year || !formData.password || formData.password !== formData.confirmPassword}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Creating...</span>
                    </>
                  ) : (
                    <span>Create Account</span>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-white/20"></div>
            <span className="px-4 text-white/50 text-sm">or sign up with</span>
            <div className="flex-1 border-t border-white/20"></div>
          </div>

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl py-3 px-4 transition-all">
              <Chrome className="w-5 h-5 text-white/70" />
              <span className="text-white/70 text-sm font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl py-3 px-4 transition-all">
              <Github className="w-5 h-5 text-white/70" />
              <span className="text-white/70 text-sm font-medium">GitHub</span>
            </button>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-white/60">
              Already have an account?{' '}
              <button className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}