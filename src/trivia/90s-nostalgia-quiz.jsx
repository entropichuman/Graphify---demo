import React, { useState } from 'react';

const questions = [
  {
    question: "డోర్డర్శన్ లో 'చిత్రహార్' చూసినప్పుడు నీ feel ఏంటి?",
    options: [
      { text: "Ammamma tho kurchoni, volume pedhaga petti chusam - pure gold ✨", score: 10 },
      { text: "Remember chesukuntunna, but not that emotionally attached", score: 6 },
      { text: "Vinnanu gani exact ga gurtu ledu", score: 3 },
      { text: "What's Chitrahaar? I'm too young for this 😅", score: 0 }
    ]
  },
  {
    question: "Sunday morning 'Ramayan' or 'Mahabharat' miss aithe feel enti?",
    options: [
      { text: "Prapancham aagipoyinatu undedi - week ruined! 😢", score: 10 },
      { text: "Badha aithe unde, but life continued", score: 6 },
      { text: "Okay anukunevadini, no big deal", score: 3 },
      { text: "Never watched these serials actually", score: 0 }
    ]
  },
  {
    question: "ఫోటో తీయించుకోవాలంటే process ఏంటి నీకు తెలుసా?",
    options: [
      { text: "Studio ki velli, pose ichhi, 1 week wait chesi collect chesevallam 📸", score: 10 },
      { text: "Film camera use chesevallam, develop cheyyali ani telusu", score: 7 },
      { text: "Heard about it, but never experienced", score: 3 },
      { text: "Why wait? Phone lo selfie ante saripothadi", score: 0 }
    ]
  },
  {
    question: "క్రికెట్ score తెలుసుకోవాలంటే ఏం చేసేవాళ్ళం?",
    options: [
      { text: "Commentary radio lo vindam, newspaper lo score chusam next day 📻", score: 10 },
      { text: "TV lo scrolling text wait chesi chusam patiently", score: 8 },
      { text: "Calling friends and asking constantly", score: 5 },
      { text: "Phone lo cricinfo/cricbuzz open cheste saripothadi kada", score: 0 }
    ]
  },
  {
    question: "టీచర్ గారు chalk తో నిన్ను కొట్టినప్పుడు feel ఏంటి?",
    options: [
      { text: "Deserved ane feeling - discipline part of education then 😭", score: 10 },
      { text: "Badha ayyedi but common ga undedi aa time lo", score: 7 },
      { text: "I escaped mostly, but saw others getting hit", score: 4 },
      { text: "That's abuse bro! Different times I guess", score: 0 }
    ]
  },
  {
    question: "స్నేహితుడి ఇంటికి వెళ్ళాలంటే ఎలా చెప్పేవాళ్ళం?",
    options: [
      { text: "Valla intiki velli gate knock chesi pilichevaadini 🚪", score: 10 },
      { text: "Landline ki phone chesi 'uncle/aunty, X unda?' 📞", score: 8 },
      { text: "Previous day plan chesi fix cheskunevallam", score: 5 },
      { text: "WhatsApp message 'bro coming over' - simple", score: 0 }
    ]
  },
  {
    question: "గుండెల్లో నొప్పి వచ్చినప్పుడు మందు ఏంటి?",
    options: [
      { text: "Vicks vapour rub - universal solution for everything! 💚", score: 10 },
      { text: "Hot water bottle and paracetamol", score: 7 },
      { text: "Amma homemade kashayam", score: 8 },
      { text: "Google symptoms and panic", score: 0 }
    ]
  },
  {
    question: "Birthday ki gifts enti expect chesevallam?",
    options: [
      { text: "Pen set, diary, Natraj pencil box - practical gifts 📝", score: 10 },
      { text: "Clothes, story books, maybe a toy", score: 7 },
      { text: "Chocolates and greeting card with shayari", score: 8 },
      { text: "Latest gadgets, expensive brands - customized gifts", score: 0 }
    ]
  },
  {
    question: "వేసవి సెలవుల్లో చేసేది ఏంటి ఎక్కువ?",
    options: [
      { text: "Nana/nani intiki velli, cousins tho aadukoni, mango thini 🥭", score: 10 },
      { text: "Drawing/painting classes, cricket with colony friends", score: 8 },
      { text: "TV chusi, cycle kotti, bore kotti", score: 6 },
      { text: "International vacation, summer camps, expensive activities", score: 0 }
    ]
  },
  {
    question: "కొత్త సినిమా release aithe tickets ela konnevi?",
    options: [
      { text: "Theatre ki velli line lo nilchoni, black lo konnevi sometimes 🎬", score: 10 },
      { text: "Advance booking for first day first show - pure excitement!", score: 9 },
      { text: "Weekend aithe casual ga chusevi, no tension", score: 5 },
      { text: "BookMyShow lo book cheste saripothadi, or OTT lo chudam", score: 0 }
    ]
  },
  {
    question: "స్కూల్ లో మధ్యాహ్న భోజనం memories ఎలా ఉన్నాయి?",
    options: [
      { text: "Tiffin box exchange, sharing antha common - pure bonding 🍱", score: 10 },
      { text: "Amma pettina parota/pickle/rice - nostalgic smell eh veru", score: 10 },
      { text: "Canteen lo samosa/puffs kondam pooling chesi", score: 8 },
      { text: "School lo lunch box carry cheyyaledu, canteen undedi", score: 3 }
    ]
  },
  {
    question: "డోర్డర్శన్ లో 'మలగుడి డేస్' చూసినప్పుడు feel?",
    options: [
      { text: "Swami and friends - childhood captured perfectly! Emotional 😢", score: 10 },
      { text: "Good serial anukunevadini, enjoyed watching", score: 7 },
      { text: "Chusanu kani deep connection ledu", score: 4 },
      { text: "Never heard of this show", score: 0 }
    ]
  },
  {
    question: "కార్టూన్ network రాకముందు ఏం చూసేవాళ్ళం?",
    options: [
      { text: "Duck Tales, Talespin, Jungle Book DD Metro lo - golden era! 📺", score: 10 },
      { text: "Local dubbed cartoons like 'Vikram Betal', 'Mowgli'", score: 9 },
      { text: "Whatever was available on DD, no options", score: 7 },
      { text: "Cartoon Network tho ne start chesanu", score: 0 }
    ]
  },
  {
    question: "ఎక్జామ్ results ఎలా తెలుసుకునేవాళ్ళం?",
    options: [
      { text: "Notice board lo hall ticket number search chesi chuddam - heart racing! 💓", score: 10 },
      { text: "Newspaper lo register number search - stomach lo butterflies", score: 10 },
      { text: "School lo velli collect chesevaadini personally", score: 8 },
      { text: "SMS/email/app notification - instant gratification", score: 0 }
    ]
  },
  {
    question: "Video game ante first memory enti?",
    options: [
      { text: "Brick game, Mario card esi TV lo aadukovadam - magic! 🎮", score: 10 },
      { text: "Video game parlour ki velli, tokens tho Street Fighter", score: 10 },
      { text: "Computer class lo Dave, Dangerous Dave", score: 8 },
      { text: "PS5, Xbox - latest consoles tho start", score: 0 }
    ]
  },
  {
    question: "స్కూల్ టైం లో పెన్ ఫ్రెండ్స్ ఉన్నారా?",
    options: [
      { text: "Magazine lo address chusi letter raasedi - waited weeks for reply ✉️", score: 10 },
      { text: "Classmate lo address section chusi pen friends cheskunnam", score: 10 },
      { text: "Concept telusu but never tried", score: 5 },
      { text: "Instagram lo DMs enough kada, why letters?", score: 0 }
    ]
  },
  {
    question: "గ్యాస్ బుక్ ఖాళీ అయితే process ఏంటి?",
    options: [
      { text: "Ration card tho agency ki velli manually book chesi, delivery wait 🔥", score: 10 },
      { text: "Phone chesi order chesevi, 2-3 days wait", score: 7 },
      { text: "Parents chesevaru, naaku exact process teliyadu", score: 4 },
      { text: "App lo order - next day delivery guaranteed", score: 0 }
    ]
  },
  {
    question: "స్నేహితుడి పుట్టినరోజుకు wish ఎలా చేసేవాళ్ళం?",
    options: [
      { text: "Greeting card koni personally ichevaadini with chocolates 🎂", score: 10 },
      { text: "Landline lo phone chesi wish chesevaadini morning lo", score: 9 },
      { text: "School lo cake cut chesevi, simple celebrations", score: 7 },
      { text: "WhatsApp/Instagram story tag - '11:59pm' posting", score: 0 }
    ]
  },
  {
    question: "టీవీ రిమోట్ ఎవరి దగ్గర ఉండేది?",
    options: [
      { text: "Nanna daggare - remote power = ultimate power! 👑", score: 10 },
      { text: "Ammamma/tata - they watched serials, we adjusted", score: 9 },
      { text: "Fight chesi convince chesi maa programs chusevallam", score: 7 },
      { text: "Everyone had their own devices/TVs, no fights", score: 0 }
    ]
  },
  {
    question: "పాఠశాల వెళ్ళడానికి ముందు ఏం చేసేవాళ్ళం?",
    options: [
      { text: "Prayer cheppali, breakfast thinali, bag check - routine set! 🎒", score: 10 },
      { text: "Uniform iron chesi ready avtam, shoes polish", score: 9 },
      { text: "Last minute homework copy chesi pampinchukoni", score: 8 },
      { text: "Online class login - breakfast thintu attendi", score: 0 }
    ]
  }
];

export default function NinetiesNostalgiaQuiz() {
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
        title: "100% Pure 90s Soul! 🥺✨",
        message: "Bro/sis... you ARE the 90s! Doordarshan lo puttav, Chitrahaar lo perigav, brick game tho balisav. Ee generation nunchi asalu baytaki raledu neeku. That innocent smile, that simple joy, those genuine friendships - annitaa nee lo unnai. 90s kids ki nuvve role model! 👑",
        emoji: "😭💛",
        subtext: "Your soul still lives in those golden days when happiness was a Rs.1 Pepsi and friends were made without WiFi."
      };
    } else if (percentage >= 75) {
      return {
        title: "90s Kid Certified! 🌟😊",
        message: "Areyyy! Nuvvu proper 90s kid eh! DD Metro, video parlour, pen friends - anni experience chesav. Modern world lo unna, heart lo 90s spirit strong ga undi. Sometimes you wish time machine unte 1995 ki vellipovali ani anukuntav kada? We feel you! 🫂",
        emoji: "🥹💚",
        subtext: "You carry the 90s in your heart while living in 2020s - the perfect balance!"
      };
    } else if (percentage >= 60) {
      return {
        title: "90s Vibes Present! 😌💫",
        message: "Koncham 90s, konchem 2000s - you're the bridge generation! Late 90s baby or early 2000s kid emo, but 90s culture ni experience chesav partial ga. That's still special! Doordarshan fade out avvadam choosav, internet ravadam choosav. Lucky you! 🌈",
        emoji: "😊💙",
        subtext: "You witnessed the beautiful transition - analog to digital, simple to complex!"
      };
    } else if (percentage >= 40) {
      return {
        title: "Some 90s Memories! 🤔💭",
        message: "Thoda bahut 90s touch undi, but mostly you're a modern soul. Parents/elder siblings nundi 90s stories vinnav, kani direct experience thakkuva. Kani that's okay! Every generation has its own beautiful memories. 90s special anthe! 😌",
        emoji: "🙂💜",
        subtext: "You appreciate the 90s, even if you didn't fully live it!"
      };
    } else {
      return {
        title: "Gen Z/Alpha Baby! 👶📱",
        message: "Bro/sis, you're a complete digital native! 90s ante neeku history chapter laga undi. WiFi, smartphone, OTT - idhe nee world. And that's perfectly fine! But 90s lo oka simple magic undi - try cheyyi sometime those simple joys. No judgement, just different times! 🌟",
        emoji: "😄💖",
        subtext: "Every generation is special - yours will have its own nostalgia in 2050!"
      };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-yellow-900 to-orange-950 text-amber-50 p-4 md:p-8 relative overflow-hidden">
      {/* VHS Static Effect Overlay */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(255, 255, 255, 0.03) 2px,
          rgba(255, 255, 255, 0.03) 4px
        )`
      }} />
      
      {/* Floating Nostalgia Items */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 3}s`
            }}
          >
            {['📺', '📻', '💾', '📼', '🎮', '✉️', '📞', '🎂', '📝'][Math.floor(Math.random() * 9)]}
          </div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-[fadeInDown_1.2s_ease-out]">
          <div className="flex justify-center gap-3 mb-6 text-5xl md:text-6xl">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>📺</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💾</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🎮</span>
            <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>📻</span>
          </div>
          
          <div className="mb-4">
            <h1 className="text-5xl md:text-8xl font-black mb-2 leading-tight" style={{
              fontFamily: '"Cooper Black", "Arial Black", serif',
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 30%, #fbbf24 60%, #d97706 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '4px 4px 8px rgba(0,0,0,0.3)',
              transform: 'skew(-2deg)'
            }}>
              90s NOSTALGIA
            </h1>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-yellow-600/30 blur-xl" />
              <p className="relative text-2xl md:text-4xl font-bold text-yellow-300 tracking-wide" style={{
                fontFamily: '"Comic Sans MS", cursive',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
              }}>
                తెలుగు ఎడిషన్ 🥺💛
              </p>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-yellow-600 to-transparent rounded-full animate-pulse" />
            <span className="text-3xl">✨</span>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-yellow-600 to-transparent rounded-full animate-pulse" />
          </div>
          
          <p className="text-lg md:text-xl text-yellow-200/90 max-w-2xl mx-auto leading-relaxed italic">
            "Those were the days my friend, we thought they'd never end..." 🎵
          </p>
        </div>

        {/* Main Container */}
        <div className="bg-gradient-to-br from-orange-900/90 to-yellow-900/90 border-4 border-yellow-700 rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md relative animate-[scaleIn_0.8s_ease-out_0.3s_both]" style={{
          boxShadow: '0 0 60px rgba(251, 191, 36, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.1)'
        }}>
          {/* Decorative corners */}
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full border-4 border-yellow-300 shadow-2xl flex items-center justify-center text-3xl animate-spin-slow">
            ⭐
          </div>
          <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-full border-4 border-orange-300 shadow-2xl flex items-center justify-center text-3xl" style={{
            animation: 'spin-slow 4s linear infinite reverse'
          }}>
            💫
          </div>
          
          {currentScreen === 'start' && (
            <div className="text-center space-y-8 animate-[fadeIn_0.8s_ease-out]">
              <div className="text-7xl md:text-9xl mb-6 animate-pulse" style={{
                filter: 'drop-shadow(0 0 20px rgba(251, 191, 36, 0.6))'
              }}>
                🥺💛
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black text-yellow-100 leading-tight" style={{
                fontFamily: '"Comic Sans MS", "Marker Felt", cursive',
                textShadow: '3px 3px 6px rgba(0,0,0,0.4)'
              }}>
                ఎంత 90s Kid వో చూద్దాం! 🤔
              </h2>
              
              <div className="bg-orange-950/70 border-4 border-yellow-600/70 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 animate-pulse" />
                <p className="text-lg md:text-xl text-yellow-100 leading-relaxed mb-4">
                  Doordarshan నుంచి brick game వరకు... chocolate pencil నుంచి tiffin exchange వరకు... 
                </p>
                <p className="text-base md:text-lg text-yellow-200/90 leading-relaxed mb-4">
                  20 emotional & hilarious questions తో మీ 90s soul percentage తెలుసుకోండి! 🎭
                </p>
                <div className="bg-yellow-900/40 border-2 border-yellow-500/50 rounded-xl p-4 mt-4">
                  <p className="text-sm md:text-base text-yellow-200 italic">
                    ⚠️ Warning: This quiz might make you cry, laugh, and call your childhood friends! 😭😂📞
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {[
                  { emoji: '📺', text: 'DD Metro' },
                  { emoji: '🎮', text: 'Brick Game' },
                  { emoji: '✉️', text: 'Pen Friends' },
                  { emoji: '📞', text: 'Landline' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-yellow-800/40 border-3 border-yellow-500/50 rounded-xl p-4 hover:scale-105 hover:border-yellow-400 transition-all duration-300 shadow-lg animate-[slideUp_0.6s_ease-out_both]" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="text-5xl mb-2">{item.emoji}</div>
                    <div className="font-bold text-yellow-100 text-sm">{item.text}</div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-4 flex-wrap text-5xl animate-pulse">
                <span>🥺</span>
                <span>💛</span>
                <span>😭</span>
                <span>✨</span>
              </div>

              <button
                onClick={startQuiz}
                className="relative px-10 py-6 text-2xl md:text-3xl font-black tracking-wide uppercase bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-white rounded-2xl shadow-2xl shadow-orange-600/60 hover:shadow-orange-600/80 hover:scale-110 hover:-rotate-1 transition-all duration-300 border-4 border-yellow-300 group"
                style={{ fontFamily: '"Impact", "Arial Black", sans-serif' }}
              >
                <span className="relative z-10 drop-shadow-lg">START! చూద్దాం! 🚀</span>
                <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
            </div>
          )}

          {currentScreen === 'quiz' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center border-4 border-yellow-300 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform">
                  <span className="text-3xl font-black text-white transform rotate-3">{currentQuestion + 1}</span>
                </div>
                <div className="flex-1 h-6 bg-orange-950/70 rounded-full border-3 border-yellow-600 overflow-hidden shadow-inner relative">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 transition-all duration-700 relative"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 animate-ping" />
                  </div>
                </div>
                <span className="text-yellow-200 font-black text-xl bg-orange-800/60 px-4 py-2 rounded-full border-3 border-yellow-500 shadow-lg">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-800/50 to-orange-800/50 border-4 border-yellow-500/70 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500" />
                <h2 className="text-2xl md:text-4xl font-black text-yellow-50 leading-relaxed relative" style={{
                  fontFamily: '"Segoe UI", "Nirmala UI", sans-serif',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.4)'
                }}>
                  {questions[currentQuestion].question}
                </h2>
                <div className="flex items-center gap-2 mt-4 text-yellow-300 text-sm md:text-base">
                  <span className="text-2xl">💭</span>
                  <span className="italic font-semibold">Close your eyes and remember... 🥺</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.score)}
                    className="w-full text-left p-5 md:p-7 bg-gradient-to-r from-orange-800/70 to-yellow-800/70 border-4 border-yellow-600/60 text-yellow-50 text-base md:text-xl rounded-2xl hover:border-yellow-400 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-yellow-500/40 transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-black text-xl border-3 border-yellow-300 shadow-lg transform group-hover:rotate-12 group-hover:scale-110 transition-all">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="relative z-10 flex-1 leading-relaxed font-semibold">{option.text}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/20 to-orange-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <div className="absolute top-0 right-0 text-7xl opacity-5 transform translate-x-6 -translate-y-6 group-hover:opacity-10 transition-opacity">
                      {['📺', '📻', '💾', '🎮'][idx % 4]}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentScreen === 'results' && (
            <div className="space-y-10 animate-[fadeIn_1s_ease-out]">
              {(() => {
                const result = getResultMessage();
                const percentage = getPercentage();
                
                return (
                  <>
                    <div className="text-center space-y-8">
                      <div className="text-8xl md:text-9xl mb-6 animate-bounce" style={{
                        filter: 'drop-shadow(0 0 30px rgba(251, 191, 36, 0.8))'
                      }}>
                        {result.emoji}
                      </div>
                      
                      <div className="relative inline-block">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-3xl blur-3xl opacity-70 animate-pulse" />
                        <div className="relative bg-gradient-to-br from-orange-800 to-yellow-800 border-4 border-yellow-400 rounded-3xl p-8 md:p-14 shadow-2xl">
                          <div className="text-3xl md:text-4xl font-black text-yellow-200 mb-4 uppercase tracking-wider" style={{
                            fontFamily: '"Arial Black", sans-serif'
                          }}>
                            Your 90s Soul
                          </div>
                          <div className="relative">
                            <div className="text-7xl md:text-9xl font-black mb-4" style={{
                              fontFamily: 'Impact, sans-serif',
                              background: 'linear-gradient(135deg, #fef3c7 0%, #fbbf24 50%, #f59e0b 100%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              backgroundClip: 'text',
                              textShadow: '6px 6px 0 rgba(0,0,0,0.2)',
                              filter: 'drop-shadow(0 0 20px rgba(251, 191, 36, 0.5))'
                            }}>
                              {percentage}%
                            </div>
                          </div>
                          <div className="text-base md:text-lg uppercase tracking-widest text-yellow-400 font-bold">
                            Pure Nostalgia Level
                          </div>
                        </div>
                      </div>

                      <h2 className="text-3xl md:text-5xl font-black px-4 leading-tight" style={{
                        fontFamily: '"Comic Sans MS", cursive',
                        background: 'linear-gradient(135deg, #fef3c7 0%, #fde047 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        textShadow: '3px 3px 6px rgba(0,0,0,0.3)'
                      }}>
                        {result.title}
                      </h2>
                      
                      <div className="bg-gradient-to-br from-orange-900/80 to-yellow-900/80 border-4 border-yellow-500 rounded-3xl p-6 md:p-10 max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500" />
                        <p className="text-lg md:text-2xl text-yellow-100 leading-relaxed font-medium mb-6" style={{
                          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                        }}>
                          {result.message}
                        </p>
                        <div className="bg-yellow-800/50 border-3 border-yellow-400/70 rounded-2xl p-5 md:p-6 mt-6 relative">
                          <div className="absolute -top-3 left-6 bg-yellow-500 text-orange-950 px-4 py-1 rounded-full text-sm font-black border-2 border-yellow-300 shadow-lg">
                            💫 SPECIAL NOTE
                          </div>
                          <p className="text-base md:text-lg text-yellow-200 italic leading-relaxed pt-2">
                            {result.subtext}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-center gap-4 flex-wrap text-6xl mt-8">
                        {['🥺', '💛', '😭', '✨', '🌟', '💫', '🎭', '📺'].map((emoji, i) => (
                          <span 
                            key={i} 
                            className="animate-bounce drop-shadow-lg" 
                            style={{ 
                              animationDelay: `${i * 0.1}s`,
                              filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.6))'
                            }}
                          >
                            {emoji}
                          </span>
                        ))}
                      </div>

                      <div className="bg-orange-950/60 border-3 border-yellow-600/70 rounded-2xl p-6 max-w-2xl mx-auto">
                        <p className="text-yellow-200 text-base md:text-lg italic leading-relaxed">
                          "Life was slower, simpler, and somehow... more beautiful. We didn't have much, but we had everything that mattered. Those days, those memories, that innocence - they're priceless treasures we carry in our hearts forever." 💛✨
                        </p>
                      </div>
                    </div>

                    <div className="text-center mt-12">
                      <button
                        onClick={restartQuiz}
                        className="relative px-10 py-6 text-2xl font-black tracking-wide uppercase bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-white rounded-2xl shadow-2xl shadow-orange-600/60 hover:shadow-orange-600/80 hover:scale-110 hover:rotate-1 transition-all duration-300 border-4 border-yellow-300 group"
                        style={{ fontFamily: '"Impact", sans-serif' }}
                      >
                        <span className="relative z-10 drop-shadow-lg">RELIVE AGAIN! 🔄✨</span>
                        <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-10 space-y-3">
          <p className="text-yellow-400/80 text-base md:text-lg italic font-semibold">
            "కొన్ని రోజులు మర్చిపోలేం... కొన్ని జ్ఞాపకాలు మాత్రం శాశ్వతం..." 💛
          </p>
          <p className="text-yellow-500/60 text-sm">
            Made with tears of joy and bucket loads of nostalgia 🥺✨
          </p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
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
          animation: spin-slow 6s linear infinite;
        }
      `}</style>
    </div>
  );
}