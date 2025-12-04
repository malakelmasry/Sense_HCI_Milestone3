import { useNavigate } from 'react-router-dom';
import { Globe, BookOpen, Users, Sparkles } from 'lucide-react';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: "#2AAE9A" }}>  
    <div className="max-w-6xl w-full grid grid-cols-2 gap-12 items-center">
        {/* Left side - Hero content */}
        <div className="text-white space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Sparkles className="w-5 h-5" />
            <span>Cultural Learning Made Fun!</span>
          </div>
          
          <h1 className="text-6xl">
            Explore the World's Cultures
          </h1>
          
          <p className="text-xl text-white/90">
            An interactive learning platform designed for primary school children to discover traditions, languages, and celebrations from around the globe.
          </p>
          
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-[#2AAE9A] px-8 py-4 rounded-2xl hover:bg-[#F7FAF9] transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-[#1F8575] backdrop-blur-sm text-white px-8 py-4 rounded-2xl hover:bg-[#1F8575]/90 transition-all border-2 border-white/50"
            >
              Parent Sign Up
            </button>
          </div>
        </div>

        {/* Right side - Feature cards */}
        <div className="space-y-4">
          <div className="bg-white/95 backdrop-blur-sm p-6 rounded-3xl shadow-xl">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-2xl flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl text-[#1C2B28] mb-2">Three Learning Styles</h3>
            <p className="text-[#6E7A7A]">Read/Write, Visual, and Interactive modes tailored to every child's learning preference.</p>
          </div>
          
          <div className="bg-white/95 backdrop-blur-sm p-6 rounded-3xl shadow-xl">
            <div className="w-12 h-12 bg-gradient-to-br from-[#1F8575] to-[#2AAE9A] rounded-2xl flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl text-[#1C2B28] mb-2">Cultural Education</h3>
            <p className="text-[#6E7A7A]">Explore clothing, food, festivals, languages, landmarks, and family traditions.</p>
          </div>
          
          <div className="bg-white/95 backdrop-blur-sm p-6 rounded-3xl shadow-xl">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-2xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl text-[#1C2B28] mb-2">Parent Dashboard</h3>
            <p className="text-[#6E7A7A]">Monitor progress, schedule lessons, and manage screen time with comprehensive oversight.</p>
          </div>
        </div>
      </div>
    </div>
  );
}