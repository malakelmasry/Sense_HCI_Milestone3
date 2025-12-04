import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { BookOpen, Eye, Gamepad2, Globe, ChevronRight, ChevronLeft } from 'lucide-react';

const onboardingSteps = [
  {
    title: 'Welcome to Cultural Learning!',
    description: 'A fun and interactive way for your child to explore cultures from around the world.',
    icon: Globe,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Read/Write Learning',
    description: 'Perfect for children who learn best through reading stories, passages, and written instructions. They can take notes and highlight important information.',
    icon: BookOpen,
    color: 'from-blue-500 to-cyan-500',
    features: ['Text-based lessons', 'Note-taking tools', 'Highlight features', 'Written quizzes']
  },
  {
    title: 'Visual Learning',
    description: 'Ideal for visual learners who understand better with images, illustrations, and color-coded information. Lessons include comics, infographics, and visual sequences.',
    icon: Eye,
    color: 'from-green-500 to-emerald-500',
    features: ['Illustrated content', 'Comic-style lessons', 'Colorful infographics', 'Visual memory aids']
  },
  {
    title: 'Interactive Learning',
    description: 'Best for hands-on learners who enjoy games, puzzles, and activities. Your child can learn through drag-and-drop games, matching activities, and interactive challenges.',
    icon: Gamepad2,
    color: 'from-orange-500 to-red-500',
    features: ['Gamified activities', 'Drag-and-drop puzzles', 'Matching games', 'Timed challenges']
  }
];

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeOnboarding();
      navigate('/parent/dashboard');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigate('/parent/dashboard');
  };

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        {/* Progress indicators */}
        <div className="flex justify-center gap-2 mb-12">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep
                  ? 'w-12 bg-gradient-to-r from-purple-500 to-pink-500'
                  : index < currentStep
                  ? 'w-8 bg-purple-300'
                  : 'w-8 bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Content card */}
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <div className="text-center mb-8">
            <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center bg-gradient-to-br ${step.color}`}>
              <Icon className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-4xl text-gray-900 mb-4">{step.title}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{step.description}</p>
          </div>

          {step.features && (
            <div className="grid grid-cols-2 gap-4 mt-8 max-w-2xl mx-auto">
              {step.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-50 px-6 py-4 rounded-2xl flex items-center gap-3"
                >
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${step.color}`} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-12">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <button
              onClick={handleSkip}
              className="text-gray-500 hover:text-gray-700 px-6 py-3"
            >
              Skip Tutorial
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step counter */}
        <div className="text-center mt-6 text-gray-500">
          Step {currentStep + 1} of {onboardingSteps.length}
        </div>
      </div>
    </div>
  );
}
