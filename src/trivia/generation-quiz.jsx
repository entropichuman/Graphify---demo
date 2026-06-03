import React, { useState } from 'react';

const questions = [
  {
    question: "Family function ki dress code enti bhayya?",
    options: [
      { text: "Kurta-pajama with Nehru jacket - timeless class ✨", gen: 'boomer', score: 10 },
      { text: "Casual shirt and jeans - smart casual ante idhe 👔", gen: 'genx', score: 10 },
      { text: "Branded polo tee and chinos - modern but respectful 👕", gen: 'millennial', score: 10 },
      { text: "Oversized hoodie with joggers - comfort > everything 🔥", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Birthday celebration plans ela untai?",
    options: [
      { text: "Simple family dinner at home, cake cutting, done ✅", gen: 'boomer', score: 10 },
      { text: "Restaurant booking, close friends, organized party 🎉", gen: 'genx', score: 10 },
      { text: "Pub/brewery with squad, Instagram stories, hashtags 📸", gen: 'millennial', score: 10 },
      { text: "Late night drive, Netflix binge, or 'no plans' vibes 😴", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "నీ comfort food ఏంటి రా?",
    options: [
      { text: "అమ్మ చేసిన సాంబార్ అన్నం - nothing beats it! 🍚", gen: 'boomer', score: 10 },
      { text: "Maggi with chai - quick, nostalgic, perfect 🍜", gen: 'genx', score: 10 },
      { text: "Pizza, burger, Swiggy lo top rated - variety king 🍕", gen: 'millennial', score: 10 },
      { text: "Instant noodles at 3am while gaming - fuel ⚡", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Holiday ante neeku first thought enti?",
    options: [
      { text: "Temple visit, pilgrimage, peaceful getaway 🛕", gen: 'boomer', score: 10 },
      { text: "Hill station with family, proper planning, bookings 🏔️", gen: 'genx', score: 10 },
      { text: "Beach resort, couple goals, aesthetic photos 🏖️", gen: 'millennial', score: 10 },
      { text: "Sleep till 2pm, game, scroll, repeat - best vacation 😎", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Music playlist lo emi undhi mostly?",
    options: [
      { text: "Old Hindi classics - Kishore, Rafi, Lata golden era 🎵", gen: 'boomer', score: 10 },
      { text: "90s/2000s Telugu hits - Devi Sri, Chitti, nostalgia max 🎸", gen: 'genx', score: 10 },
      { text: "Arijit, Sid Sriram, mix of old & new vibes 🎧", gen: 'millennial', score: 10 },
      { text: "International rap, K-pop, indie - anything but Telugu 🌍", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Phone lo screen time entha untundhi daily?",
    options: [
      { text: "1-2 hours max - just calls & WhatsApp family groups 📞", gen: 'boomer', score: 10 },
      { text: "3-4 hours - work emails, news, YouTube sometimes 📧", gen: 'genx', score: 10 },
      { text: "5-7 hours - social media, work, shopping, everything 📱", gen: 'millennial', score: 10 },
      { text: "8+ hours easy - phone extension of my hand basically 🔌", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Shopping ela chestav bhayya?",
    options: [
      { text: "Local market lo, touch & feel cheసి, bargain cheసి 🛒", gen: 'boomer', score: 10 },
      { text: "Mall ki veltam weekend, proper window shopping 🏬", gen: 'genx', score: 10 },
      { text: "Online+offline mix - compare prices, reviews chusi 💳", gen: 'millennial', score: 10 },
      { text: "Midnight Amazon scroll, one-click buy, regret next day 📦", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Social media lo nee presence enti?",
    options: [
      { text: "WhatsApp family groups lo good morning messages 🌅", gen: 'boomer', score: 10 },
      { text: "Facebook active user - share articles, comment sagam 👍", gen: 'genx', score: 10 },
      { text: "Instagram, LinkedIn - curated posts, professional mix 📸", gen: 'millennial', score: 10 },
      { text: "TikTok/Insta reels addict - trends follow avvakapothe FOMO 🎬", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "ఉదయాన లేవగానే ఏం చేస్తావ్?",
    options: [
      { text: "Newspaper chaduvutha, tea tho - routine set! ☕", gen: 'boomer', score: 10 },
      { text: "Fresh ayyi ready avtham, TV news or radio 📻", gen: 'genx', score: 10 },
      { text: "Phone check cheసి, notifications clear cheస్తా 🔔", gen: 'millennial', score: 10 },
      { text: "Snooze x5, finally lechi phone scroll - survival mode 😵", gen: 'genz', score: 10 }
    ]
  },
  {
    question: "Work-life balance ante neeku artham enti?",
    options: [
      { text: "9-5 fixed, weekends family time - discipline first! ⏰", gen: 'boomer', score: 10 },
      { text: "Overtime sometimes okay, but boundaries maintain chesta 💼", gen: 'genx', score: 10 },
      { text: "Hustle culture, side projects, LinkedIn posts 💪", gen: 'millennial', score: 10 },
      { text: "Mental health >>> job, resign chesesta if toxic 🧠", gen: 'genz', score: 10 }
    ]
  }
];

const generations = {
  boomer: {
    name: "Boomer",
    emoji: "👴",
    color: "#8b7355",
    description: "Traditional & timeless"
  },
  genx: {
    name: "Gen X",
    emoji: "🎸",
    color: "#4a5568",
    description: "The forgotten generation"
  },
  millennial: {
    name: "Millennial",
    emoji: "📱",
    color: "#3b82f6",
    description: "Avocado toast lovers"
  },
  genz: {
    name: "Gen Z",
    emoji: "🔥",
    color: "#8b5cf6",
    description: "Digital natives"
  }
};

export default function GenerationQuiz() {
  const [currentScreen, setCurrentScreen] = useState('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ boomer: 0, genx: 0, millennial: 0, genz: 0 });

  const startQuiz = () => {
    setCurrentScreen('quiz');
    setCurrentQuestion(0);
    setScores({ boomer: 0, genx: 0, millennial: 0, genz: 0 });
  };

  const handleAnswer = (gen, score) => {
    setScores(prev => ({ ...prev, [gen]: prev[gen] + score }));
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setCurrentScreen('results');
    }
  };

  const restartQuiz = () => {
    setCurrentScreen('start');
  };

  const calculatePercentages = () => {
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    return Object.entries(scores).reduce((acc, [key, value]) => {
      acc[key] = total > 0 ? Math.round((value / total) * 100) : 0;
      return acc;
    }, {});
  };

  const getDominantGeneration = () => {
    return Object.entries(scores).reduce((max, [key, value]) => 
      value > max.value ? { type: key, value } : max
    , { type: 'genz', value: 0 });
  };

  const getResultMessage = (genType) => {
    const messages = {
      boomer: {
        title: "OK Boomer! 👴📰",
        message: "Arre babu, you're old school and proud! WhatsApp forwards, newspaper in hand, and 'back in my day' stories ready. Traditional values strong ga unnai. Respect! 🙏",
        funFact: "Fun fact: You probably have 50+ family WhatsApp groups 😂"
      },
      genx: {
        title: "Classic Gen X Vibes! 🎸🎮",
        message: "Balance master meeru! Technology telusu but overboard kadu. MTV generation nundi ippati varaku adapt ayyaru. Underrated but unstoppable! 💪",
        funFact: "Fun fact: You remember life before smartphones AND after 📱"
      },
      millennial: {
        title: "Peak Millennial Energy! ☕📸",
        message: "Instagram stories, side hustles, and 'let's grab coffee' - that's you! LinkedIn lo active, startups gurinchi matladtav. Hustle culture victim kuda maybe 😅",
        funFact: "Fun fact: Your password is probably still from 2010 🔐"
      },
      genz: {
        title: "100% Gen Z Confirmed! 🔥💯",
        message: "Bruh! Memes language, TikTok trends, and mental health awareness - peak Gen Z! Phone lekunda life undadu neeku. OK Boomer ante ready ga untav 😎",
        funFact: "Fun fact: You've never used a floppy disk and that's fine 💾"
      }
    };
    return messages[genType];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-950 text-white p-4 md:p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            {['👴', '🎸', '📱', '🔥'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-[slideDown_1s_ease-out]">
          <div className="flex justify-center gap-4 mb-6 text-6xl">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>👴</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🎸</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>📱</span>
            <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🔥</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight" style={{
            fontFamily: '"Arial Black", sans-serif',
            background: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 50%, #f97316 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 80px rgba(167, 139, 250, 0.5)'
          }}>
            WHICH GENERATION?
          </h1>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full" />
            <span className="text-2xl">⏳</span>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full" />
          </div>
          <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            నువ్వు ఏ తరం రా బాబూ? 🤔
          </p>
        </div>

        {/* Main Container */}
        <div className="bg-gradient-to-br from-purple-900/80 to-indigo-900/80 border-4 border-purple-500 rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-lg relative animate-[fadeIn_0.8s_ease-out_0.3s_both]">
          {/* Decorative corner badges */}
          <div className="absolute -top-3 -left-3 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-4 border-purple-300 shadow-lg flex items-center justify-center text-2xl">
            🎯
          </div>
          <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full border-4 border-pink-300 shadow-lg flex items-center justify-center text-2xl">
            ⚡
          </div>
          
          {currentScreen === 'start' && (
            <div className="text-center space-y-8 animate-[fadeIn_0.8s_ease-out]">
              <div className="text-7xl mb-6 animate-spin-slow">🎭</div>
              <h2 className="text-3xl md:text-5xl font-black text-purple-100" style={{
                fontFamily: '"Comic Sans MS", cursive',
                textShadow: '3px 3px 6px rgba(0,0,0,0.4)'
              }}>
                Time Travel Test! ⏰✨
              </h2>
              <div className="bg-purple-950/60 border-3 border-purple-400 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
                <p className="text-lg md:text-xl text-purple-200 leading-relaxed mb-4">
                  Boomer నుంచి Gen Z వరకు - you could be anyone! 🎪
                </p>
                <p className="text-base md:text-lg text-purple-300">
                  Answer 10 hilarious questions mixing Telugu & English to discover your TRUE generation! No cap fr fr 🧢
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {Object.entries(generations).map(([key, gen]) => (
                  <div key={key} className="bg-purple-800/40 border-2 border-purple-400/50 rounded-xl p-4 hover:scale-105 transition-transform">
                    <div className="text-4xl mb-2">{gen.emoji}</div>
                    <div className="font-bold text-purple-200">{gen.name}</div>
                    <div className="text-xs text-purple-400 mt-1">{gen.description}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={startQuiz}
                className="relative px-10 py-5 text-2xl font-black tracking-wide uppercase bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-2xl shadow-2xl shadow-purple-600/50 hover:shadow-purple-600/70 hover:scale-110 hover:rotate-2 transition-all duration-300 border-4 border-purple-300"
                style={{ fontFamily: '"Impact", sans-serif' }}
              >
                <span className="relative z-10">START QUIZ! 🚀</span>
                <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
              </button>
            </div>
          )}

          {currentScreen === 'quiz' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center border-4 border-purple-300 shadow-lg transform -rotate-6">
                  <span className="text-2xl font-black text-white transform rotate-6">{currentQuestion + 1}</span>
                </div>
                <div className="flex-1 h-5 bg-purple-950/70 rounded-full border-3 border-purple-500 overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 transition-all duration-500 shadow-[0_0_25px_rgba(167,139,250,0.9)] relative"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                  </div>
                </div>
                <span className="text-purple-300 font-black text-lg bg-purple-800/50 px-3 py-1 rounded-full border-2 border-purple-400">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>
              
              <div className="bg-gradient-to-r from-purple-800/60 to-pink-800/60 border-4 border-purple-400/70 rounded-2xl p-6 md:p-8 shadow-xl">
                <h2 className="text-2xl md:text-4xl font-black text-purple-50 leading-relaxed" style={{
                  fontFamily: '"Segoe UI", sans-serif',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {questions[currentQuestion].question}
                </h2>
                <div className="flex items-center gap-2 mt-3 text-purple-300 text-sm">
                  <span>💭</span>
                  <span className="italic">Think before you click bro!</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.gen, option.score)}
                    className="w-full text-left p-5 md:p-7 bg-gradient-to-r from-purple-700/60 to-indigo-700/60 border-3 border-purple-500/60 text-purple-50 text-base md:text-xl rounded-2xl hover:border-pink-400 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-500/40 transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-black text-lg border-3 border-pink-300 shadow-lg transform group-hover:rotate-12 transition-transform">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="relative z-10 flex-1 leading-relaxed font-semibold">{option.text}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-400/20 to-orange-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <div className="absolute top-0 right-0 text-6xl opacity-10 transform translate-x-4 -translate-y-4">
                      {generations[option.gen].emoji}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentScreen === 'results' && (
            <div className="space-y-8 animate-[fadeIn_0.8s_ease-out]">
              {(() => {
                const dominant = getDominantGeneration();
                const resultMsg = getResultMessage(dominant.type);
                const percentages = calculatePercentages();
                
                return (
                  <>
                    <div className="text-center space-y-6">
                      <div className="text-8xl md:text-9xl animate-bounce mb-6">
                        {generations[dominant.type].emoji}
                      </div>
                      
                      <div className="relative inline-block">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-60 animate-pulse" />
                        <div className="relative bg-gradient-to-br from-purple-800 to-pink-800 border-4 border-purple-300 rounded-3xl p-8 md:p-12 shadow-2xl">
                          <div className="text-2xl md:text-3xl font-bold text-purple-200 mb-3 uppercase tracking-wider">
                            You are...
                          </div>
                          <div className="text-6xl md:text-8xl font-black mb-4" style={{
                            fontFamily: 'Impact, sans-serif',
                            background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textShadow: '4px 4px 0 rgba(0,0,0,0.2)'
                          }}>
                            {generations[dominant.type].name}
                          </div>
                          <div className="text-xl text-purple-300 font-semibold">
                            {percentages[dominant.type]}% Match!
                          </div>
                        </div>
                      </div>

                      <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 px-4" style={{
                        fontFamily: '"Comic Sans MS", cursive',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                      }}>
                        {resultMsg.title}
                      </h2>
                      
                      <div className="bg-purple-900/70 border-4 border-purple-400 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl">
                        <p className="text-lg md:text-xl text-purple-100 leading-relaxed mb-4">
                          {resultMsg.message}
                        </p>
                        <div className="bg-pink-900/40 border-2 border-pink-500 rounded-xl p-4 mt-4">
                          <p className="text-base text-pink-200 italic">
                            {resultMsg.funFact}
                          </p>
                        </div>
                      </div>

                      {/* All Generation Percentages */}
                      <div className="grid md:grid-cols-2 gap-4 mt-8">
                        {Object.entries(percentages)
                          .sort(([, a], [, b]) => b - a)
                          .map(([type, percentage], idx) => (
                            <div
                              key={type}
                              className="bg-purple-800/40 border-3 border-purple-500/50 rounded-2xl p-5 relative overflow-hidden animate-[slideUp_0.6s_ease-out_both]"
                              style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                              <div 
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600/30 to-pink-600/30 transition-all duration-1000 delay-500"
                                style={{ width: `${percentage}%` }}
                              />
                              <div className="relative flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <span className="text-4xl">{generations[type].emoji}</span>
                                  <span className="font-bold text-xl text-purple-100">{generations[type].name}</span>
                                </div>
                                <span className="text-3xl font-black text-purple-200">{percentage}%</span>
                              </div>
                            </div>
                          ))}
                      </div>

                      <div className="flex justify-center gap-4 flex-wrap text-5xl mt-8">
                        {['🎉', '✨', '🔥', '💯', '🎊'].map((emoji, i) => (
                          <span key={i} className="animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
                            {emoji}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-center mt-10">
                      <button
                        onClick={restartQuiz}
                        className="relative px-10 py-5 text-2xl font-black tracking-wide uppercase bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-2xl shadow-2xl shadow-purple-600/50 hover:shadow-pink-600/70 hover:scale-110 hover:-rotate-2 transition-all duration-300 border-4 border-purple-300"
                        style={{ fontFamily: '"Impact", sans-serif' }}
                      >
                        <span className="relative z-10">RETAKE! 🔄</span>
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-purple-400/60 text-sm">
          <p className="mb-2">From typewriters to TikTok - we've seen it all! 📱✨</p>
          <p className="italic">Made with nostalgia & memes 🎭</p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}