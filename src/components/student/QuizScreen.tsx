import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { CheckCircle, XCircle } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    type: 'multiple-choice',
    question: 'What is traditional clothing worn for?',
    options: [
      'Only for sleeping',
      'Special occasions and celebrations',
      'Playing sports',
      'Swimming'
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    type: 'multiple-choice',
    question: 'Which country is the Kimono from?',
    options: ['China', 'Korea', 'Japan', 'Thailand'],
    correctAnswer: 2
  },
  {
    id: 3,
    type: 'matching',
    question: 'Match the clothing with the correct country',
    pairs: [
      { item: 'Sari', match: 'India' },
      { item: 'Kilt', match: 'Scotland' },
      { item: 'Kimono', match: 'Japan' }
    ],
    correctAnswer: 'matching'
  },
  {
    id: 4,
    type: 'image-choice',
    question: 'Which color often represents good luck in many Asian cultures?',
    options: ['Blue', 'Red', 'Green', 'Purple'],
    correctAnswer: 1
  },
  {
    id: 5,
    type: 'true-false',
    question: 'Traditional clothing helps people show pride in their culture',
    correctAnswer: true
  }
];

export default function QuizScreen() {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();
  const { lessons } = useAppContext();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | boolean | null>(null);
  const [matchingAnswers, setMatchingAnswers] = useState<{[key: string]: string}>({});
  const [answers, setAnswers] = useState<(number | boolean | string | null)[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const lesson = lessons.find(l => l.id === lessonId);
  const question = quizQuestions[currentQuestion];
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;

  if (!lesson) return null;

  const handleAnswerSelect = (answer: number | boolean) => {
    setSelectedAnswer(answer);
  };

  const handleMatchingSelect = (item: string, match: string) => {
    setMatchingAnswers(prev => ({
      ...prev,
      [item]: match
    }));
  };

  const handleSubmit = () => {
    const newAnswers = [...answers];
    if (question.type === 'matching') {
      newAnswers[currentQuestion] = JSON.stringify(matchingAnswers);
    } else {
      newAnswers[currentQuestion] = selectedAnswer;
    }
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      navigate(`/student/quiz/${lessonId}/results`, { state: { answers } });
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setMatchingAnswers({});
      setShowFeedback(false);
    }
  };

  const isCorrect = () => {
    if (question.type === 'true-false' || question.type === 'multiple-choice' || question.type === 'image-choice') {
      return selectedAnswer === question.correctAnswer;
    } else if (question.type === 'matching' && question.pairs) {
      // Check if all matches are correct
      return question.pairs.every(pair => matchingAnswers[pair.item] === pair.match);
    }
    return false;
  };

  const canSubmit = () => {
    if (question.type === 'matching' && question.pairs) {
      return question.pairs.every(pair => matchingAnswers[pair.item]);
    }
    return selectedAnswer !== null;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-4xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-20 h-20 mx-auto mb-4 rounded-3xl flex items-center justify-center text-4xl shadow-xl"
            style={{ backgroundColor: lesson.color + '30' }}
          >
            🎯
          </div>
          <h1 className="text-4xl text-gray-900 mb-2">Quiz Time!</h1>
          <p className="text-xl text-gray-600">Test what you learned about {lesson.title}</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Question {currentQuestion + 1} of {quizQuestions.length}</span>
            <span className="text-gray-600">{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                backgroundColor: lesson.color
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100 mb-8">
          <h2 className="text-2xl text-gray-900 mb-8 text-center">{question.question}</h2>

          {/* Multiple Choice */}
          {(question.type === 'multiple-choice' || question.type === 'image-choice') && question.options && (
            <div className="grid grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    selectedAnswer === index
                      ? showFeedback
                        ? isCorrect()
                          ? 'bg-green-100 border-green-500'
                          : 'bg-red-100 border-red-500'
                        : 'bg-purple-100 border-purple-500'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900">{option}</span>
                    {showFeedback && selectedAnswer === index && (
                      isCorrect() ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Matching */}
          {question.type === 'matching' && question.pairs && (
            <div className="space-y-6">
              {question.pairs.map((pair, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-2xl">
                  <div className="flex items-center gap-6">
                    {/* Item */}
                    <div className="flex-1">
                      <div className="bg-purple-100 border-2 border-purple-300 rounded-xl p-4 text-center">
                        <p className="text-lg text-gray-900">{pair.item}</p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="text-3xl text-gray-400">→</div>

                    {/* Match Options */}
                    <div className="flex-1">
                      <div className="grid grid-cols-1 gap-2">
                        {question.pairs.map((matchPair) => (
                          <button
                            key={matchPair.match}
                            onClick={() => !showFeedback && handleMatchingSelect(pair.item, matchPair.match)}
                            disabled={showFeedback}
                            className={`p-3 rounded-xl border-2 transition-all text-center ${
                              matchingAnswers[pair.item] === matchPair.match
                                ? showFeedback
                                  ? pair.match === matchPair.match
                                    ? 'bg-green-100 border-green-500'
                                    : 'bg-red-100 border-red-500'
                                  : 'bg-blue-100 border-blue-500'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-gray-900">{matchPair.match}</span>
                              {showFeedback && matchingAnswers[pair.item] === matchPair.match && (
                                pair.match === matchPair.match ? (
                                  <CheckCircle className="w-5 h-5 text-green-600" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-red-600" />
                                )
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* True/False */}
          {question.type === 'true-false' && (
            <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
              <button
                onClick={() => !showFeedback && handleAnswerSelect(true)}
                disabled={showFeedback}
                className={`p-8 rounded-2xl border-2 transition-all ${
                  selectedAnswer === true
                    ? showFeedback
                      ? isCorrect()
                        ? 'bg-green-100 border-green-500'
                        : 'bg-red-100 border-red-500'
                      : 'bg-purple-100 border-purple-500'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="text-center">
                  <div className="text-5xl mb-3">✓</div>
                  <span className="text-xl text-gray-900">True</span>
                </div>
              </button>
              <button
                onClick={() => !showFeedback && handleAnswerSelect(false)}
                disabled={showFeedback}
                className={`p-8 rounded-2xl border-2 transition-all ${
                  selectedAnswer === false
                    ? showFeedback
                      ? isCorrect()
                        ? 'bg-green-100 border-green-500'
                        : 'bg-red-100 border-red-500'
                      : 'bg-purple-100 border-purple-500'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="text-center">
                  <div className="text-5xl mb-3">✗</div>
                  <span className="text-xl text-gray-900">False</span>
                </div>
              </button>
            </div>
          )}

          {/* Feedback */}
          {showFeedback && (
            <div className={`mt-8 p-6 rounded-2xl ${isCorrect() ? 'bg-green-50 border-2 border-green-300' : 'bg-orange-50 border-2 border-orange-300'}`}>
              <div className="flex items-start gap-4">
                <div className="text-4xl">
                  {isCorrect() ? '🎉' : '💡'}
                </div>
                <div>
                  <h4 className={`text-xl mb-2 ${isCorrect() ? 'text-green-900' : 'text-orange-900'}`}>
                    {isCorrect() ? 'Correct!' : 'Not quite right'}
                  </h4>
                  <p className={isCorrect() ? 'text-green-700' : 'text-orange-700'}>
                    {isCorrect()
                      ? 'Great job! You really understood this lesson!'
                      : 'That\'s okay! Learning is about trying. The correct answer helps us remember better.'}
                  </p>
                  {!isCorrect() && (
                    <div className="mt-3 p-3 bg-white rounded-xl border border-orange-200">
                      <p className="text-sm text-orange-800 mb-1">The correct answer is:</p>
                      <p className="text-orange-900">
                        {(question.type === 'multiple-choice' || question.type === 'image-choice') && question.options && (
                          <span>{question.options[question.correctAnswer as number]}</span>
                        )}
                        {question.type === 'true-false' && (
                          <span>{question.correctAnswer ? 'True' : 'False'}</span>
                        )}
                        {question.type === 'matching' && question.pairs && (
                          <span className="block space-y-1">
                            {question.pairs.map((pair, idx) => (
                              <span key={idx} className="block">
                                {pair.item} → {pair.match}
                              </span>
                            ))}
                          </span>
                        )}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          {!showFeedback ? (
            <button
              onClick={handleSubmit}
              disabled={!canSubmit()}
              className={`px-12 py-4 rounded-xl text-white transition-all ${
                !canSubmit()
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-12 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
            >
              {isLastQuestion ? 'See Results' : 'Next Question'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}