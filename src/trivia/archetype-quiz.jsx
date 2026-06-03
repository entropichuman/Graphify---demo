import React, { useState } from 'react';

const archetypes = {
  alpha: { name: 'Alpha', color: '#d4af37' },
  sigma: { name: 'Sigma', color: '#808080' },
  beta: { name: 'Beta', color: '#cd7f32' },
  omega: { name: 'Omega', color: '#4a4a4a' }
};

const questions = [
  {
    question: "You walk into a party where you don't know anyone. What's your move?",
    options: [
      { text: "Introduce myself to the host, make myself known, become the life of the party", type: 'alpha' },
      { text: "Find the quietest corner, observe everyone, leave when I feel like it", type: 'sigma' },
      { text: "Look for friendly faces, join a conversation, help set up or clean up", type: 'beta' },
      { text: "Hang by the bookshelf or the dog, deep dive into random conversations", type: 'omega' }
    ]
  },
  {
    question: "The gym is packed. Every bench is taken. You:",
    options: [
      { text: "Ask how many sets they have left, assert my presence, get my workout done", type: 'alpha' },
      { text: "Change my entire routine, train something else, don't need their equipment anyway", type: 'sigma' },
      { text: "Wait patiently, chat with others, maybe offer to spot someone", type: 'beta' },
      { text: "Skip the gym today, go for a run instead, probably better for my mind anyway", type: 'omega' }
    ]
  },
  {
    question: "A heated argument breaks out in your friend group. You:",
    options: [
      { text: "Step in immediately, take control, shut it down with authority", type: 'alpha' },
      { text: "Watch for a minute, then ghost the whole situation—not my circus", type: 'sigma' },
      { text: "Play mediator, hear both sides, try to find common ground", type: 'beta' },
      { text: "Analyze who's actually right, probably say something philosophical, then leave", type: 'omega' }
    ]
  },
  {
    question: "You just got promoted at work. First thing you do:",
    options: [
      { text: "Post about it, celebrate big, let everyone know I earned this", type: 'alpha' },
      { text: "Tell no one, enjoy it privately, results speak louder than announcements", type: 'sigma' },
      { text: "Thank my team, share credit, take everyone out for drinks", type: 'beta' },
      { text: "Reflect on what it means, journal about it, wonder if this is really what I want", type: 'omega' }
    ]
  },
  {
    question: "It's Friday night. Your ideal plan is:",
    options: [
      { text: "Hit the club, be seen, network, own the room", type: 'alpha' },
      { text: "Solo night drive, headphones in, maybe grab food at 2am alone", type: 'sigma' },
      { text: "Game night with the crew, good vibes, lots of laughs", type: 'beta' },
      { text: "Deep YouTube rabbit hole, new documentary, existential thoughts at 4am", type: 'omega' }
    ]
  },
  {
    question: "Someone disrespects you in public. Your response:",
    options: [
      { text: "Confront them immediately, make sure everyone knows that's not acceptable", type: 'alpha' },
      { text: "Ice them out completely, they're dead to me, move on like they don't exist", type: 'sigma' },
      { text: "Pull them aside later, talk it out privately, give them a chance to apologize", type: 'beta' },
      { text: "Mentally note it, decide they're not worth my energy, pity their insecurity", type: 'omega' }
    ]
  },
  {
    question: "You're picking a new car. What matters most?",
    options: [
      { text: "Performance, brand prestige, how it makes me look pulling up", type: 'alpha' },
      { text: "Reliability, no one needs to notice it, gets me where I need to go", type: 'sigma' },
      { text: "Safety ratings, room for friends, good for road trips", type: 'beta' },
      { text: "Fuel efficiency, minimal environmental impact, or something quirky and unique", type: 'omega' }
    ]
  },
  {
    question: "Your group project is falling apart. One week until deadline. You:",
    options: [
      { text: "Take over completely, delegate tasks, make sure we crush it", type: 'alpha' },
      { text: "Do my part perfectly, let others figure out theirs, my grade won't suffer", type: 'sigma' },
      { text: "Organize a group meeting, motivate everyone, we're all in this together", type: 'beta' },
      { text: "Pull an all-nighter doing everyone's work while listening to podcasts", type: 'omega' }
    ]
  },
  {
    question: "You witness someone getting bullied. What do you do?",
    options: [
      { text: "Step in immediately, confront the bully, shut that down publicly", type: 'alpha' },
      { text: "Pull the victim aside later, offer advice on how to handle it themselves", type: 'sigma' },
      { text: "Comfort the victim, report it to someone, rally others to support them", type: 'beta' },
      { text: "Feel angry, think about society's problems, maybe write about it later", type: 'omega' }
    ]
  },
  {
    question: "You have a completely free Sunday. Zero obligations. You:",
    options: [
      { text: "Plan something ambitious—new skill, networking event, dominate the day", type: 'alpha' },
      { text: "Disappear off the grid, phone off, pure solitude, recharge my way", type: 'sigma' },
      { text: "Brunch with friends, maybe help someone move, casual hangouts", type: 'beta' },
      { text: "Read, create something weird, think about the universe, nap at random times", type: 'omega' }
    ]
  }
];

const archetypeDescriptions = {
  alpha: "The natural leader. Assertive, confident, and commanding. You thrive in competitive environments and aren't afraid to take charge.",
  sigma: "The lone wolf. Independent, self-reliant, and enigmatic. You march to your own beat and value personal freedom above all.",
  beta: "The supportive pillar. Loyal, cooperative, and empathetic. You excel in team settings and value harmony and connection.",
  omega: "The intellectual observer. Thoughtful, unconventional, and introspective. You prioritize wisdom and creative pursuits over social hierarchies."
};

export default function ArchetypeAssessment() {
  const [currentScreen, setCurrentScreen] = useState('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ alpha: 0, sigma: 0, beta: 0, omega: 0 });

  const startQuiz = () => {
    setCurrentScreen('quiz');
    setCurrentQuestion(0);
    setScores({ alpha: 0, sigma: 0, beta: 0, omega: 0 });
  };

  const handleAnswer = (type) => {
    setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
    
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

  const getDominantArchetype = () => {
    return Object.entries(scores).reduce((max, [key, value]) => 
      value > max.value ? { type: key, value } : max
    , { type: 'alpha', value: 0 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-200 p-4 md:p-8 relative overflow-hidden">
      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
      }} />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-[slideDown_0.8s_ease-out]">
          <h1 className="text-6xl md:text-8xl font-black mb-2 tracking-[0.1em]" style={{
            fontFamily: 'Impact, "Arial Black", sans-serif',
            background: 'linear-gradient(135deg, #d4af37 0%, #cd7f32 50%, #d4af37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 40px rgba(212, 175, 55, 0.3)'
          }}>
            ARCHETYPE
          </h1>
          <div className="h-0.5 w-4/5 mx-auto bg-gradient-to-r from-transparent via-yellow-600 to-transparent mb-4" />
          <p className="text-sm md:text-base tracking-[0.3em] uppercase text-zinc-500 font-semibold">
            Discover Your Dominant Trait
          </p>
        </div>

        {/* Main Container */}
        <div className="bg-zinc-900/80 border border-zinc-700 rounded-sm p-6 md:p-12 shadow-2xl backdrop-blur-sm relative animate-[fadeIn_0.8s_ease-out_0.3s_both]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-600 to-transparent" />
          
          {currentScreen === 'start' && (
            <div className="text-center space-y-8 animate-[fadeIn_0.8s_ease-out]">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-wide">
                Uncover Your True Nature
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
                Answer 10 questions to reveal your personality archetype distribution. 
                Are you the commanding Alpha, the independent Sigma, the loyal Beta, 
                or the introspective Omega? There's no right answer—only your truth.
              </p>
              <button
                onClick={startQuiz}
                className="relative px-8 py-4 text-xl font-bold tracking-[0.15em] uppercase bg-gradient-to-br from-yellow-600 to-yellow-700 text-zinc-950 rounded-sm shadow-lg shadow-yellow-600/40 hover:shadow-yellow-600/60 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group"
              >
                <span className="relative z-10">Begin Assessment</span>
                <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-600 rounded-full" />
              </button>
            </div>
          )}

          {currentScreen === 'quiz' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-sm uppercase tracking-[0.2em] text-zinc-500">
                <span>Question {currentQuestion + 1} / {questions.length}</span>
                <div className="flex-1 h-0.5 bg-zinc-800 relative overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-600 to-red-600 transition-all duration-500 shadow-[0_0_10px_#d4af37]"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 leading-snug tracking-wide">
                {questions[currentQuestion].question}
              </h2>
              
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.type)}
                    className="w-full text-left p-5 md:p-6 bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 text-zinc-200 text-base md:text-lg rounded-sm hover:border-yellow-600 hover:translate-x-1 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10">{option.text}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-600/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentScreen === 'results' && (
            <div className="space-y-8 animate-[fadeIn_0.8s_ease-out]">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 tracking-wide">
                  Your Archetype Profile
                </h2>
                <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
                  Your personality blueprint has been analyzed. Here's how you align with each archetype.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {Object.entries(calculatePercentages())
                  .sort(([, a], [, b]) => b - a)
                  .map(([type, percentage], idx) => (
                    <div
                      key={type}
                      className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 p-6 md:p-8 rounded-sm relative overflow-hidden animate-[slideUp_0.6s_ease-out_both]"
                      style={{ 
                        animationDelay: `${idx * 0.1}s`,
                      }}
                    >
                      <div 
                        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 to-red-600 transition-transform duration-1000 delay-500 origin-left"
                        style={{ transform: `scaleX(${percentage / 100})` }}
                      />
                      
                      {getDominantArchetype().type === type && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-600 text-zinc-950 text-xs font-bold tracking-wider uppercase rounded-sm shadow-lg shadow-yellow-600/50">
                          Dominant
                        </div>
                      )}
                      
                      <div className="text-2xl md:text-3xl font-bold text-yellow-600 uppercase tracking-[0.1em] mb-2">
                        {archetypes[type].name}
                      </div>
                      <div className="text-5xl md:text-6xl font-black text-zinc-100 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                        {percentage}%
                      </div>
                      <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                        {archetypeDescriptions[type]}
                      </p>
                    </div>
                  ))}
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={restartQuiz}
                  className="relative px-8 py-4 text-xl font-bold tracking-[0.15em] uppercase bg-gradient-to-br from-yellow-600 to-yellow-700 text-zinc-950 rounded-sm shadow-lg shadow-yellow-600/40 hover:shadow-yellow-600/60 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group"
                >
                  <span className="relative z-10">Retake Assessment</span>
                  <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-600 rounded-full" />
                </button>
              </div>
            </div>
          )}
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
      `}</style>
    </div>
  );
}