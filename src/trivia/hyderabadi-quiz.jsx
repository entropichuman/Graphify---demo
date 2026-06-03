import React, { useState } from 'react';

const questions = [
  {
    question: "బిర్యానీ అంటే నీకు ఏంటి? (What does biryani mean to you?)",
    options: [
      { text: "Paradise ki weekly pilgrimage - no questions asked", score: 10 },
      { text: "Bawarchi, Shah Ghouse rotation lo - I know the menu by heart", score: 8 },
      { text: "Swiggy lo order chestha, but Paradiseే preference", score: 5 },
      { text: "Biryani is biryani bhai, koi bhi chalega", score: 2 }
    ]
  },
  {
    question: "Traffic lo stuck aithe nee first reaction enti?",
    options: [
      { text: "*Honks continuously* SIDE DO YAAR! *hand gestures intensify*", score: 10 },
      { text: "Calmly accept kar liya - ye Hyderabad hai boss", score: 8 },
      { text: "Google Maps lo alternate route search chestha", score: 5 },
      { text: "Wait what's traffic? I use metro like a civilized person", score: 1 }
    ]
  },
  {
    question: "ఇరాని చాయ్ లేకుండా నీ రోజు ఎలా ఉంటుంది?",
    options: [
      { text: "Incomplete hai bhai - blue tea without Osmania biscuit is crime", score: 10 },
      { text: "Nimrah ki special chai, nothing else compares", score: 8 },
      { text: "Chai is chai, home lo bhi bana sakta", score: 4 },
      { text: "I'm more of a coffee person actually", score: 0 }
    ]
  },
  {
    question: "Someone says 'Charminar' - First thing in your mind:",
    options: [
      { text: "Pathar Ghatti ki pearl shopping aur Laad Bazaar memories", score: 10 },
      { text: "4 o'clock, cigarettes not allowed, historical monument", score: 7 },
      { text: "Nice place for photos yaar", score: 4 },
      { text: "That iconic structure I saw once in pictures", score: 1 }
    ]
  },
  {
    question: "Hyderabadi Hindi me baat kar - your comfort level:",
    options: [
      { text: "Kaiku nahi hoga? Mujhe toh fluent hai pura!", score: 10 },
      { text: "Hau, thoda bahut bol leta lekin", score: 7 },
      { text: "I try karta but proper Hindi nikal jaata", score: 4 },
      { text: "I speak English or pure Telugu only", score: 1 }
    ]
  },
  {
    question: "Tank Bund pe walk karne ka mood:",
    options: [
      { text: "Weekly ritual hai - evening time, breeze, peanuts, perfection", score: 10 },
      { text: "Kabhi kabhi jaata when friends plan karte", score: 6 },
      { text: "Crowded lagta hai, I prefer Necklace Road", score: 3 },
      { text: "Never been there actually", score: 0 }
    ]
  },
  {
    question: "రామ్జాన్ టైం లో ఏం చేస్తావ్?",
    options: [
      { text: "Haleem everyday! Pista House se leke Shah Ghouse tak tour", score: 10 },
      { text: "Few times try karta - festive vibes best hai", score: 7 },
      { text: "Ek baar taste kar liya, kaafi spicy tha", score: 4 },
      { text: "What's haleem?", score: 0 }
    ]
  },
  {
    question: "Your reaction when someone says Mumbai > Hyderabad:",
    options: [
      { text: "KAIKU? Explain kar how? *ready to debate for 3 hours*", score: 10 },
      { text: "Arre bhai, each city has its own vibe - but Hyderabad best", score: 8 },
      { text: "Okay cool, people have preferences", score: 3 },
      { text: "Actually agree kar leta, valid points hai", score: 0 }
    ]
  },
  {
    question: "నీ వాట్సాప్ గ్రూప్ పేరు ఏంటి?",
    options: [
      { text: "Hyderabadi Boys/Bindaas Gang/Dost Log - classic", score: 10 },
      { text: "Something creative with 'HYD' in it", score: 7 },
      { text: "Normal name like 'Friends' or 'College Gang'", score: 4 },
      { text: "I don't really name my groups", score: 1 }
    ]
  },
  {
    question: "Dilsukhnagar lo shopping - your experience:",
    options: [
      { text: "Mecca hai bhai - budget friendly, varieties unlimited, bargaining master", score: 10 },
      { text: "Good for certain things, but thoda crowded", score: 7 },
      { text: "Been there once or twice, okay okay", score: 4 },
      { text: "I prefer malls tbh", score: 1 }
    ]
  }
];

export default function HyderabadiQuiz() {
  const [currentScreen, setCurrentScreen] = useState('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const startQuiz = () => {
    setCurrentScreen('quiz');
    setCurrentQuestion(0);
    setTotalScore(0);
  };

  const handleAnswer = (score) => {
    setTotalScore(prev => prev + score);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setCurrentScreen('results');
    }
  };

  const restartQuiz = () => {
    setCurrentScreen('start');
  };

  const getPercentage = () => {
    const maxScore = questions.length * 10;
    return Math.round((totalScore / maxScore) * 100);
  };

  const getResultMessage = () => {
    const percentage = getPercentage();
    
    if (percentage >= 90) {
      return {
        title: "100% ASLI HYDERABADI! 🔥",
        message: "Bhai tu toh Hyderabad ka ambassador hai! Biryani blood me hai, Irani chai veins me. Kaiku? KAIKUUUU! You define the city yaar. Respect! 🙏",
        emoji: "👑"
      };
    } else if (percentage >= 70) {
      return {
        title: "Pakka Hyderabadi Vibes! 💪",
        message: "Arre wah! Tu proper Hyderabadi hai boss. Thoda bahut modern touch hai but roots strong hai. Paradise regular customer confirm! 🍗",
        emoji: "⭐"
      };
    } else if (percentage >= 50) {
      return {
        title: "Half Hyderabadi, Half Confused 😅",
        message: "Somewhere in between hai tu. City ko jaanta hai but that 'kaiku' spirit missing hai thoda. More biryani khao, more Irani chai piyo! 🫖",
        emoji: "🤷"
      };
    } else if (percentage >= 30) {
      return {
        title: "Tourist Mode Activated 🗺️",
        message: "Bhai tu toh visitor lagta hai. Hyderabad me rehta hai but soul me kahin aur hai. Koi nahi, we welcome everyone yaar! Time se sab seekh jaayega. 🤝",
        emoji: "🧳"
      };
    } else {
      return {
        title: "GPS Lost - Wrong City? 🛸",
        message: "Matlab... tu sure hai Hyderabad me rehta hai? Or Google Maps galat jagah le aayi? 😂 Don't worry, biryani kha aur shuru kar transformation!",
        emoji: "❓"
      };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-950 via-amber-900 to-orange-950 text-amber-50 p-4 md:p-8 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.3) 0%, transparent 50%),
                         radial-gradient(circle at 80% 80%, rgba(251, 146, 60, 0.3) 0%, transparent 50%)`
      }} />
      
      {/* Biryani Pattern Overlay */}
      <div className="fixed inset-0 opacity-5 pointer-events-none text-6xl">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute animate-pulse" style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
          }}>🍗</div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-[bounce_1s_ease-in-out]">
          <div className="inline-block mb-4 text-7xl animate-[spin_3s_ease-in-out_infinite]">🍛</div>
          <h1 className="text-6xl md:text-8xl font-black mb-2 tracking-tight" style={{
            fontFamily: '"Comic Sans MS", "Chalkboard SE", "Arial Rounded MT Bold", cursive',
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #fbbf24 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 60px rgba(251, 191, 36, 0.5)',
            transform: 'rotate(-2deg)'
          }}>
            HI! DER? ABADI
          </h1>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-2xl">☕</span>
            <div className="h-1 w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full" />
            <span className="text-2xl">🏍️</span>
            <div className="h-1 w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full" />
            <span className="text-2xl">🕌</span>
          </div>
          <p className="text-lg md:text-xl font-bold text-amber-300 tracking-wide">
            The Ultimate Hyderabadi-ness Test!
          </p>
        </div>

        {/* Main Container */}
        <div className="bg-gradient-to-br from-orange-900/90 to-amber-900/90 border-4 border-amber-600 rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-sm relative animate-[fadeIn_0.8s_ease-out_0.3s_both]">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full border-4 border-amber-300 shadow-lg">
            <span className="font-black text-orange-950 text-sm tracking-wider">KAIKU TEST</span>
          </div>
          
          {currentScreen === 'start' && (
            <div className="text-center space-y-8 pt-4 animate-[fadeIn_0.8s_ease-out]">
              <div className="text-6xl mb-4 animate-bounce">🤔</div>
              <h2 className="text-3xl md:text-4xl font-black text-amber-100" style={{
                fontFamily: '"Comic Sans MS", cursive'
              }}>
                Kitna Hyderabadi Hai Tu Boss?
              </h2>
              <div className="bg-orange-950/50 border-2 border-amber-500 rounded-2xl p-6 max-w-2xl mx-auto">
                <p className="text-lg text-amber-200 leading-relaxed mb-4">
                  ये quiz karega decide how much Hyderabadi blood flows in your veins! 💉
                </p>
                <p className="text-base text-amber-300">
                  10 मज़ेदार questions, biryani references, aur full on Hyderabadi vibes. Ready hai kya? 🎯
                </p>
              </div>
              <div className="flex justify-center gap-4 flex-wrap text-4xl animate-pulse">
                <span>🍗</span>
                <span>🫖</span>
                <span>🏍️</span>
                <span>💎</span>
                <span>🕌</span>
              </div>
              <button
                onClick={startQuiz}
                className="relative px-10 py-5 text-2xl font-black tracking-wide uppercase bg-gradient-to-br from-amber-400 via-orange-500 to-amber-400 text-orange-950 rounded-2xl shadow-2xl shadow-amber-600/50 hover:shadow-amber-600/70 hover:scale-105 hover:-rotate-1 transition-all duration-300 border-4 border-amber-300"
                style={{ fontFamily: '"Comic Sans MS", cursive' }}
              >
                <span className="relative z-10">Let's Go! Chalo! 🚀</span>
                <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
              </button>
            </div>
          )}

          {currentScreen === 'quiz' && (
            <div className="space-y-8 pt-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center border-4 border-amber-300 shadow-lg">
                  <span className="text-2xl font-black text-orange-950">{currentQuestion + 1}</span>
                </div>
                <div className="flex-1 h-4 bg-orange-950/50 rounded-full border-2 border-amber-600 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 transition-all duration-500 shadow-[0_0_20px_rgba(251,191,36,0.8)] animate-pulse"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <span className="text-amber-300 font-bold text-lg">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>
              
              <div className="bg-orange-950/40 border-3 border-amber-500/50 rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-amber-100 leading-relaxed mb-2" style={{
                  fontFamily: '"Segoe UI", Tahoma, sans-serif'
                }}>
                  {questions[currentQuestion].question}
                </h2>
                <div className="text-amber-400 text-sm">*Think carefully yaar! 🤔*</div>
              </div>
              
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.score)}
                    className="w-full text-left p-5 md:p-6 bg-gradient-to-r from-orange-800/80 to-amber-800/80 border-3 border-amber-600/50 text-amber-100 text-base md:text-lg rounded-2xl hover:border-amber-400 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-orange-950 font-black border-2 border-amber-300">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="relative z-10 flex-1 leading-relaxed">{option.text}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-amber-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentScreen === 'results' && (
            <div className="space-y-8 pt-4 animate-[fadeIn_0.8s_ease-out]">
              <div className="text-center space-y-6">
                <div className="text-8xl animate-bounce mb-4">
                  {getResultMessage().emoji}
                </div>
                
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
                  <div className="relative bg-gradient-to-br from-orange-800 to-amber-800 border-4 border-amber-400 rounded-3xl p-8 shadow-2xl">
                    <div className="text-7xl md:text-9xl font-black text-amber-300 mb-4" style={{
                      fontFamily: 'Impact, sans-serif',
                      textShadow: '4px 4px 0 rgba(0,0,0,0.3)'
                    }}>
                      {getPercentage()}%
                    </div>
                    <div className="text-xs md:text-sm uppercase tracking-widest text-amber-500 font-bold">
                      Hyderabadi Confirmed
                    </div>
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-black text-amber-100 px-4" style={{
                  fontFamily: '"Comic Sans MS", cursive',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                  {getResultMessage().title}
                </h2>
                
                <div className="bg-orange-950/60 border-3 border-amber-500 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
                  <p className="text-lg md:text-xl text-amber-200 leading-relaxed">
                    {getResultMessage().message}
                  </p>
                </div>

                <div className="flex justify-center gap-3 flex-wrap text-5xl mt-8">
                  <span className="animate-bounce" style={{ animationDelay: '0s' }}>🍗</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>☕</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🏍️</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>💎</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🕌</span>
                </div>
              </div>

              <div className="text-center mt-10">
                <button
                  onClick={restartQuiz}
                  className="relative px-10 py-5 text-xl font-black tracking-wide uppercase bg-gradient-to-br from-amber-400 via-orange-500 to-amber-400 text-orange-950 rounded-2xl shadow-2xl shadow-amber-600/50 hover:shadow-amber-600/70 hover:scale-105 hover:rotate-1 transition-all duration-300 border-4 border-amber-300"
                  style={{ fontFamily: '"Comic Sans MS", cursive' }}
                >
                  <span className="relative z-10">Phir Se Try Kar! 🔄</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Fun Text */}
        <div className="text-center mt-8 text-amber-400/60 text-sm italic">
          Made with ❤️ and lots of Irani chai ☕
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}