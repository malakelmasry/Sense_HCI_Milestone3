import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { ArrowLeft, ArrowRight, BookOpen, Eye, Gamepad2, StickyNote, Volume2, VolumeX, CheckCircle, XCircle } from 'lucide-react';

export default function LessonScreen() {
  const navigate = useNavigate();
  const { lessonId, mode } = useParams<{ lessonId: string; mode: string }>();
  const { lessons, updateLessonProgress } = useAppContext();
  const [currentSection, setCurrentSection] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [sortedItems, setSortedItems] = useState<{[key: string]: string[]}>({ asia: [], africa: [], europe: [] });
  const [incorrectDrops, setIncorrectDrops] = useState<string[]>([]);
  const [memoryCards, setMemoryCards] = useState<number[]>([]);
  const [memoryMatched, setMemoryMatched] = useState<number[]>([]);
  const [memoryAttempts, setMemoryAttempts] = useState(0);

  const lesson = lessons.find(l => l.id === lessonId);
  
  if (!lesson) return null;

  const sections = 3; // Each lesson has 3 sections
  const progress = Math.round(((currentSection + 1) / sections) * 100);

  const handleNext = () => {
    if (currentSection < sections - 1) {
      setCurrentSection(currentSection + 1);
      // Reset activity states when moving to next section
      setMatchedPairs([]);
      setSortedItems({ asia: [], africa: [], europe: [] });
      setIncorrectDrops([]);
      setMemoryCards([]);
      setMemoryMatched([]);
      setMemoryAttempts(0);
      updateLessonProgress(lessonId!, progress);
    } else {
      navigate(`/student/quiz/${lessonId}`);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleDragStart = (item: string) => {
    setDraggedItem(item);
  };

  const handleDrop = (target: string) => {
    if (draggedItem === target) {
      setMatchedPairs([...matchedPairs, draggedItem]);
    }
    setDraggedItem(null);
  };

  // Sort by Region handlers
  const handleRegionDragStart = (item: string) => {
    setDraggedItem(item);
  };

  const handleRegionDrop = (region: string) => {
    if (!draggedItem) return;

    const itemRegionMap: {[key: string]: string} = {
      'Kimono': 'asia',
      'Hanbok': 'asia',
      'Dashiki': 'africa',
      'Kente': 'africa',
      'Dirndl': 'europe',
      'Kilt': 'europe'
    };

    const correctRegion = itemRegionMap[draggedItem];
    
    if (correctRegion === region) {
      // Correct placement
      setSortedItems(prev => ({
        ...prev,
        [region]: [...prev[region], draggedItem]
      }));
    } else {
      // Incorrect placement - show feedback
      setIncorrectDrops(prev => [...prev, draggedItem]);
      setTimeout(() => {
        setIncorrectDrops(prev => prev.filter(item => item !== draggedItem));
      }, 1000);
    }
    
    setDraggedItem(null);
  };

  const allItemsSorted = () => {
    const total = sortedItems.asia.length + sortedItems.africa.length + sortedItems.europe.length;
    return total === 6;
  };

  // Memory Match handlers
  const memoryPairs = [
    { id: 0, emoji: '👘', name: 'Kimono' },
    { id: 1, emoji: '👘', name: 'Kimono' },
    { id: 2, emoji: '🥻', name: 'Sari' },
    { id: 3, emoji: '🥻', name: 'Sari' },
    { id: 4, emoji: '🎽', name: 'Kilt' },
    { id: 5, emoji: '🎽', name: 'Kilt' },
    { id: 6, emoji: '👔', name: 'Dashiki' },
    { id: 7, emoji: '👔', name: 'Dashiki' },
  ];

  const handleMemoryCardClick = (index: number) => {
    if (memoryCards.includes(index) || memoryMatched.includes(index) || memoryCards.length === 2) {
      return;
    }

    const newCards = [...memoryCards, index];
    setMemoryCards(newCards);

    if (newCards.length === 2) {
      setMemoryAttempts(memoryAttempts + 1);
      const [first, second] = newCards;
      
      if (memoryPairs[first].emoji === memoryPairs[second].emoji) {
        // Match found
        setTimeout(() => {
          setMemoryMatched([...memoryMatched, first, second]);
          setMemoryCards([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setMemoryCards([]);
        }, 1000);
      }
    }
  };

  // Read/Write Mode Content
  const ReadWriteMode = () => (
    <div className="grid grid-cols-5 gap-8">
      <div className="col-span-3 bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
        <h2 className="text-3xl text-gray-900 mb-6">
          {currentSection === 0 && 'Traditional Clothing: An Introduction'}
          {currentSection === 1 && 'Different Regions, Different Styles'}
          {currentSection === 2 && 'The Meaning Behind the Clothes'}
        </h2>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          {currentSection === 0 && (
            <>
              <p>
                Traditional clothing tells us stories about different cultures around the world. 
                Every country has special clothes that people wear for important celebrations and ceremonies.
              </p>
              <p>
                These special outfits are often colorful and decorated with beautiful patterns. 
                They help people show their pride in their culture and heritage.
              </p>
              <p>
                For example, in Japan, people wear kimonos for special occasions. 
                In India, many people wear saris and kurtas. Each style is unique and beautiful!
              </p>
            </>
          )}
          {currentSection === 1 && (
            <>
              <p>
                Different parts of the world have their own traditional clothing styles. 
                Let's explore some examples from around the globe!
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 my-4">
                <h4 className="text-blue-900 mb-3">Asia</h4>
                <p className="text-blue-800">Kimonos from Japan, Hanbok from Korea, and Ao Dai from Vietnam</p>
              </div>
              <div className="bg-green-50 rounded-2xl p-6 my-4">
                <h4 className="text-green-900 mb-3">Africa</h4>
                <p className="text-green-800">Dashiki from West Africa, Kente cloth from Ghana</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6 my-4">
                <h4 className="text-purple-900 mb-3">Europe</h4>
                <p className="text-purple-800">Dirndl from Germany, Kilt from Scotland</p>
              </div>
            </>
          )}
          {currentSection === 2 && (
            <>
              <p>
                Traditional clothing is more than just fabric and patterns - it carries deep meaning 
                and tells stories about a culture's history and values.
              </p>
              <p>
                Colors often have special meanings. For example, red might represent good luck in one 
                culture, while white might represent purity in another.
              </p>
              <p>
                The way traditional clothes are made, the materials used, and when they're worn all 
                tell us something important about the culture they come from.
              </p>
            </>
          )}
        </div>
      </div>

      <div className="col-span-2 space-y-6">
        <div className="bg-purple-50 rounded-3xl p-6 border border-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <StickyNote className="w-5 h-5 text-purple-600" />
            <h3 className="text-purple-900">My Notes</h3>
          </div>
          <textarea
            className="w-full h-40 p-4 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none resize-none"
            placeholder="Write down what you learned..."
          />
        </div>

        <div className="bg-blue-50 rounded-3xl p-6 border border-blue-200">
          <h4 className="text-blue-900 mb-3">📖 Key Words</h4>
          <div className="space-y-2">
            <div className="bg-white px-4 py-2 rounded-xl">
              <span className="text-blue-900">Traditional</span>
              <p className="text-sm text-gray-600">Passed down through generations</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-xl">
              <span className="text-blue-900">Culture</span>
              <p className="text-sm text-gray-600">The way of life of a group of people</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Visual Mode Content
  const VisualMode = () => (
    <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
      <h2 className="text-3xl text-gray-900 mb-8 text-center">
        {currentSection === 0 && 'What is Traditional Clothing? 🌍'}
        {currentSection === 1 && 'Clothing Around the World 👗'}
        {currentSection === 2 && 'Symbols and Meanings ✨'}
      </h2>

      {currentSection === 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center">
              <div className="text-6xl mb-4">👘</div>
              <h4 className="text-xl text-gray-900 mb-2">Special Occasions</h4>
              <p className="text-gray-700">Worn during celebrations and ceremonies</p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h4 className="text-xl text-gray-900 mb-2">Beautiful Patterns</h4>
              <p className="text-gray-700">Colorful designs with special meanings</p>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-200">
            <div className="flex items-start gap-4">
              <div className="text-5xl">💡</div>
              <div>
                <h4 className="text-xl text-yellow-900 mb-2">Did You Know?</h4>
                <p className="text-yellow-800">
                  Traditional clothing helps people show pride in their culture and remember their heritage!
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl">
              <div className="text-5xl mb-2">🎎</div>
              <p className="text-gray-800">Japan: Kimono</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl">
              <div className="text-5xl mb-2">🥻</div>
              <p className="text-gray-800">India: Sari</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl">
              <div className="text-5xl mb-2">🌺</div>
              <p className="text-gray-800">Scotland: Kilt</p>
            </div>
          </div>
        </div>
      )}

      {currentSection === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-l-4 border-red-400">
              <h4 className="text-xl text-red-900 mb-4">🌏 Asia</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                  <span className="text-3xl">👘</span>
                  <div>
                    <p className="text-gray-900">Kimono</p>
                    <p className="text-sm text-gray-600">Japan - Silk robe with beautiful patterns</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                  <span className="text-3xl">🎎</span>
                  <div>
                    <p className="text-gray-900">Hanbok</p>
                    <p className="text-sm text-gray-600">Korea - Colorful traditional dress</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 border-l-4 border-green-400">
              <h4 className="text-xl text-green-900 mb-4">🌍 Africa</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                  <span className="text-3xl">👔</span>
                  <div>
                    <p className="text-gray-900">Dashiki</p>
                    <p className="text-sm text-gray-600">West Africa - Bright, patterned shirt</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                  <span className="text-3xl">🎨</span>
                  <div>
                    <p className="text-gray-900">Kente Cloth</p>
                    <p className="text-sm text-gray-600">Ghana - Woven fabric with meanings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentSection === 2 && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h4 className="text-2xl text-purple-900 mb-6 text-center">Colors Have Meanings!</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="w-16 h-16 bg-red-500 rounded-full mx-auto mb-3"></div>
                <p className="text-gray-900">Red</p>
                <p className="text-sm text-gray-600">Good luck, celebration</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="w-16 h-16 bg-white border-4 border-gray-300 rounded-full mx-auto mb-3"></div>
                <p className="text-gray-900">White</p>
                <p className="text-sm text-gray-600">Purity, peace</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-3"></div>
                <p className="text-gray-900">Yellow/Gold</p>
                <p className="text-sm text-gray-600">Wealth, royalty</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Interactive Mode Content
  const InteractiveMode = () => {
    const matchItems = ['kimono', 'sari', 'kilt'];
    const matchTargets = ['kimono', 'sari', 'kilt'];

    const regionItems = ['Kimono', 'Hanbok', 'Dashiki', 'Kente', 'Dirndl', 'Kilt'];
    const allRegionItems = [...regionItems];

    return (
      <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-gray-900">
            {currentSection === 0 && '🎮 Match the Clothing!'}
            {currentSection === 1 && '🧩 Sort by Region'}
            {currentSection === 2 && '🧠 Memory Match Game'}
          </h2>
          <button
            onClick={() => setSoundOn(!soundOn)}
            className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all"
          >
            {soundOn ? <Volume2 className="w-6 h-6 text-gray-700" /> : <VolumeX className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {/* Section 0: Match the Clothing */}
        {currentSection === 0 && (
          <div className="space-y-8">
            <p className="text-xl text-gray-600 text-center">Drag each clothing item to match it with the correct country!</p>
            
            <div className="grid grid-cols-2 gap-12">
              {/* Draggable Items */}
              <div className="space-y-4">
                <h4 className="text-gray-900 mb-4">Clothing Items:</h4>
                {matchItems.map((item) => (
                  <div
                    key={item}
                    draggable={!matchedPairs.includes(item)}
                    onDragStart={() => handleDragStart(item)}
                    className={`p-6 rounded-2xl text-center cursor-move transition-all ${
                      matchedPairs.includes(item)
                        ? 'bg-green-100 border-2 border-green-500'
                        : 'bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300 hover:shadow-lg'
                    }`}
                  >
                    <div className="text-5xl mb-2">
                      {item === 'kimono' && '👘'}
                      {item === 'sari' && '🥻'}
                      {item === 'kilt' && '🎽'}
                    </div>
                    <p className="text-gray-900 capitalize">{item}</p>
                  </div>
                ))}
              </div>

              {/* Drop Targets */}
              <div className="space-y-4">
                <h4 className="text-gray-900 mb-4">Countries:</h4>
                {matchTargets.map((target) => (
                  <div
                    key={target}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(target)}
                    className={`p-6 rounded-2xl text-center border-4 border-dashed transition-all ${
                      matchedPairs.includes(target)
                        ? 'bg-green-50 border-green-500'
                        : 'bg-gray-50 border-gray-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="text-5xl mb-2">
                      {target === 'kimono' && '🇯🇵'}
                      {target === 'sari' && '🇮🇳'}
                      {target === 'kilt' && '🏴󠁧󠁢󠁳󠁣󠁴󠁿'}
                    </div>
                    <p className="text-gray-900">
                      {target === 'kimono' && 'Japan'}
                      {target === 'sari' && 'India'}
                      {target === 'kilt' && 'Scotland'}
                    </p>
                    {matchedPairs.includes(target) && (
                      <div className="mt-2">
                        <CheckCircle className="w-6 h-6 text-green-600 mx-auto" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {matchedPairs.length === 3 && (
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 text-center border-2 border-green-300">
                <p className="text-2xl text-green-900">🎉 Great job! You matched them all!</p>
              </div>
            )}
          </div>
        )}

        {/* Section 1: Sort by Region */}
        {currentSection === 1 && (
          <div className="space-y-8">
            <p className="text-xl text-gray-600 text-center">Drag each clothing style to its correct region!</p>

            <div className="grid grid-cols-2 gap-8">
              {/* Available Items */}
              <div>
                <h4 className="text-gray-900 mb-4">Clothing Styles:</h4>
                <div className="space-y-3">
                  {allRegionItems
                    .filter(item => 
                      !sortedItems.asia.includes(item) && 
                      !sortedItems.africa.includes(item) && 
                      !sortedItems.europe.includes(item)
                    )
                    .map((item) => (
                      <div
                        key={item}
                        draggable
                        onDragStart={() => handleRegionDragStart(item)}
                        className={`p-4 rounded-xl text-center cursor-move bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-300 hover:shadow-lg transition-all ${
                          incorrectDrops.includes(item) ? 'animate-shake bg-red-100 border-red-400' : ''
                        }`}
                      >
                        <p className="text-gray-900">{item}</p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Drop Zones */}
              <div className="space-y-4">
                {/* Asia */}
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleRegionDrop('asia')}
                  className="bg-red-50 border-4 border-dashed border-red-300 rounded-2xl p-4 min-h-[120px] hover:bg-red-100 transition-all"
                >
                  <h4 className="text-red-900 mb-3 flex items-center gap-2">
                    <span className="text-2xl">🌏</span> Asia
                  </h4>
                  <div className="space-y-2">
                    {sortedItems.asia.map(item => (
                      <div key={item} className="bg-white px-3 py-2 rounded-lg text-green-900 border border-green-300">
                        {item} ✓
                      </div>
                    ))}
                  </div>
                </div>

                {/* Africa */}
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleRegionDrop('africa')}
                  className="bg-green-50 border-4 border-dashed border-green-300 rounded-2xl p-4 min-h-[120px] hover:bg-green-100 transition-all"
                >
                  <h4 className="text-green-900 mb-3 flex items-center gap-2">
                    <span className="text-2xl">🌍</span> Africa
                  </h4>
                  <div className="space-y-2">
                    {sortedItems.africa.map(item => (
                      <div key={item} className="bg-white px-3 py-2 rounded-lg text-green-900 border border-green-300">
                        {item} ✓
                      </div>
                    ))}
                  </div>
                </div>

                {/* Europe */}
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleRegionDrop('europe')}
                  className="bg-purple-50 border-4 border-dashed border-purple-300 rounded-2xl p-4 min-h-[120px] hover:bg-purple-100 transition-all"
                >
                  <h4 className="text-purple-900 mb-3 flex items-center gap-2">
                    <span className="text-2xl">🌍</span> Europe
                  </h4>
                  <div className="space-y-2">
                    {sortedItems.europe.map(item => (
                      <div key={item} className="bg-white px-3 py-2 rounded-lg text-green-900 border border-green-300">
                        {item} ✓
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {allItemsSorted() && (
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 text-center border-2 border-green-300">
                <p className="text-2xl text-green-900">🎉 Perfect! You sorted all the clothing styles correctly!</p>
              </div>
            )}
          </div>
        )}

        {/* Section 2: Memory Match Game */}
        {currentSection === 2 && (
          <div className="space-y-8">
            <div className="text-center">
              <p className="text-xl text-gray-600 mb-4">Match the pairs of traditional clothing!</p>
              <p className="text-gray-500">Attempts: {memoryAttempts}</p>
            </div>

            <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
              {memoryPairs.map((card, index) => {
                const isFlipped = memoryCards.includes(index) || memoryMatched.includes(index);
                const isMatched = memoryMatched.includes(index);

                return (
                  <button
                    key={index}
                    onClick={() => handleMemoryCardClick(index)}
                    className={`aspect-square rounded-2xl text-5xl flex items-center justify-center transition-all transform hover:scale-105 ${
                      isFlipped
                        ? isMatched
                          ? 'bg-gradient-to-br from-green-400 to-emerald-400 border-4 border-green-500'
                          : 'bg-gradient-to-br from-blue-400 to-purple-400 border-4 border-blue-500'
                        : 'bg-gradient-to-br from-gray-200 to-gray-300 border-4 border-gray-400 hover:from-gray-300 hover:to-gray-400'
                    }`}
                  >
                    {isFlipped ? card.emoji : '?'}
                  </button>
                );
              })}
            </div>

            {memoryMatched.length === memoryPairs.length && (
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 text-center border-2 border-green-300">
                <p className="text-2xl text-green-900">🎉 Congratulations! You found all the pairs in {memoryAttempts} attempts!</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate(`/student/lesson/${lessonId}/mode-select`)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 bg-white px-4 py-2 rounded-xl shadow-sm"
            >
              <ArrowLeft className="w-5 h-5" />
              Change Mode
            </button>

            <div className="flex items-center gap-3">
              {mode === 'read-write' && (
                <>
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-900">Read & Write Mode</span>
                </>
              )}
              {mode === 'visual' && (
                <>
                  <Eye className="w-5 h-5 text-green-600" />
                  <span className="text-gray-900">Visual Mode</span>
                </>
              )}
              {mode === 'interactive' && (
                <>
                  <Gamepad2 className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-900">Interactive Mode</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-600">Progress:</span>
              <div className="w-32 bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{ width: `${progress}%`, backgroundColor: lesson.color }}
                />
              </div>
              <span className="text-gray-900">{progress}%</span>
            </div>
          </div>

          {/* Section indicator */}
          <div className="flex justify-center gap-2">
            {[...Array(sections)].map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSection
                    ? 'w-12'
                    : 'w-8'
                } ${index <= currentSection ? '' : 'opacity-30'}`}
                style={{ backgroundColor: lesson.color }}
              />
            ))}
          </div>
        </div>

        {/* Content based on mode */}
        <div className="mb-8">
          {mode === 'read-write' && <ReadWriteMode />}
          {mode === 'visual' && <VisualMode />}
          {mode === 'interactive' && <InteractiveMode />}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentSection === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
              currentSection === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
          >
            {currentSection === sections - 1 ? 'Start Quiz' : 'Next'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}