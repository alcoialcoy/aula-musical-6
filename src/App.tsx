import React, { useState, useMemo, useEffect } from 'react';
import { COURSE_DATA, getIcon } from './constants';
import type { Unit, Lesson, ViewState } from './types';
import Confetti from './components/Confetti';
import { 
  ChevronLeft, 
  CheckCircle, 
  PlayCircle, 
  Circle, 
  Moon, 
  Sun, 
  Award,
  Lightbulb,
  Laptop2,
  Dumbbell,
  HelpCircle,
  Star,
  Trophy,
  Music
} from 'lucide-react';

// --- COMPONENTS ---

// 1. Dashboard Unit Card
const UnitCard: React.FC<{ 
  unit: Unit; 
  progress: number; 
  onClick: () => void 
}> = ({ unit, progress, onClick }) => {
  return (
    <div 
      className={`glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer ${unit.colorTheme.accent} border-t-4`}
      onClick={onClick}
    >
      <div className={`absolute -right-6 -top-6 h-32 w-32 rounded-full ${unit.colorTheme.primary} opacity-10 transition-transform group-hover:scale-150`}></div>
      
      <div className="relative z-10">
        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${unit.colorTheme.primary} text-white shadow-lg`}>
          {getIcon(unit.icon, { size: 24 })}
        </div>
        <h3 className="mb-1 text-2xl font-bold dark:text-white">{unit.title}</h3>
        <p className={`mb-4 text-sm font-medium ${unit.colorTheme.text} uppercase tracking-wide`}>{unit.subtitle}</p>
        <p className="mb-6 text-slate-600 dark:text-slate-300 line-clamp-2 text-sm">{unit.description}</p>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Progreso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div 
              className={`h-full transition-all duration-500 ${unit.colorTheme.secondary}`} 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <button className={`mt-6 w-full rounded-lg py-2.5 text-sm font-bold text-white shadow-md transition-colors ${unit.colorTheme.primary} hover:opacity-90`}>
          Entrar a la Unidad
        </button>
      </div>
    </div>
  );
};

// 2. Lesson Card Component (Micro-learning chunks)
const ContentCard: React.FC<{ 
  title: string; 
  icon: React.ReactNode; 
  children: React.ReactNode; 
  colorClass: string;
  delay?: string;
}> = ({ title, icon, children, colorClass, delay = '0s' }) => (
  <div 
    className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-fade-in-up"
    style={{ animationDelay: delay }}
  >
    <div className={`px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2 ${colorClass} bg-opacity-10`}>
      <div className={`${colorClass} p-1.5 rounded-lg text-white`}>
        {icon}
      </div>
      <h4 className="font-bold text-slate-700 dark:text-slate-200">{title}</h4>
    </div>
    <div className="p-5 text-slate-600 dark:text-slate-300 leading-relaxed">
      {children}
    </div>
  </div>
);

// 3. Quiz Component
const QuizCard: React.FC<{ 
  question: string; 
  options: string[]; 
  correctIndex: number; 
  onComplete: () => void;
  isCompleted: boolean;
}> = ({ question, options, correctIndex, onComplete, isCompleted }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSelect = (idx: number) => {
    if (isCompleted) return;
    setSelected(idx);
    if (idx === correctIndex) {
      setFeedback('success');
      onComplete();
    } else {
      setFeedback('error');
    }
  };

  return (
    <div className={`rounded-xl shadow-sm border-2 overflow-hidden transition-all ${
      feedback === 'success' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 
      feedback === 'error' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 
      'border-indigo-100 dark:border-slate-700 bg-white dark:bg-slate-800'
    }`}>
      <div className="px-4 py-3 bg-indigo-100 dark:bg-slate-700 flex items-center gap-2">
        <HelpCircle size={18} className="text-indigo-600 dark:text-indigo-300" />
        <h4 className="font-bold text-indigo-900 dark:text-indigo-200">Quiz Rápido</h4>
      </div>
      <div className="p-5">
        <p className="font-medium text-lg mb-4 text-slate-800 dark:text-white">{question}</p>
        <div className="space-y-2">
          {options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isCompleted}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                isCompleted && idx === correctIndex
                  ? 'bg-green-500 text-white border-green-600'
                  : selected === idx && feedback === 'error'
                  ? 'bg-red-500 text-white border-red-600'
                  : 'border-slate-200 dark:border-slate-600 hover:bg-indigo-50 dark:hover:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {feedback === 'success' && (
          <div className="mt-4 flex items-center text-green-600 dark:text-green-400 font-bold animate-bounce">
            <Star className="mr-2" /> ¡Correcto! ¡Buen trabajo!
          </div>
        )}
      </div>
    </div>
  );
};

// 4. Metacognition Form
const MetacognitionForm: React.FC<{ onComplete: () => void, isCompleted: boolean }> = ({ onComplete, isCompleted }) => {
  const [submitted, setSubmitted] = useState(isCompleted);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onComplete();
  };

  if (submitted) {
    return (
      <div className="text-center p-12 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-green-200">
        <Trophy size={64} className="mx-auto text-yellow-400 mb-4 animate-bounce" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">¡Unidad Completada!</h2>
        <p className="text-slate-600 dark:text-slate-300">Gracias por reflexionar sobre tu aprendizaje.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-indigo-500">
      <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white flex items-center">
        <Award className="mr-2 text-indigo-500" /> Reflexión Final (Metacognición)
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            ¿Qué es lo que más te ha costado aprender en esta unidad?
          </label>
          <textarea required className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" rows={3}></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            ¿Cómo has colaborado con tus compañeros?
          </label>
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map((val) => (
              <label key={val} className="flex-1 cursor-pointer">
                <input type="radio" name="rating" required className="peer sr-only" />
                <div className="text-center py-2 rounded-lg border border-slate-200 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:text-white hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-300 transition-colors">
                  {val}
                </div>
              </label>
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-1">
             <span>Nada</span>
             <span>Mucho</span>
          </div>
        </div>

        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-transform active:scale-95">
          Enviar Reflexión y Terminar Unidad
        </button>
      </div>
    </form>
  );
};

// --- MAIN APP ---

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [completedUnits, setCompletedUnits] = useState<Set<string>>(new Set());
  const [showConfetti, setShowConfetti] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Derived State
  const currentUnit = useMemo(() => 
    COURSE_DATA.find(u => u.id === activeUnitId), 
  [activeUnitId]);

  const currentLesson = useMemo(() => 
    currentUnit?.lessons.find(l => l.id === activeLessonId), 
  [currentUnit, activeLessonId]);

  // Helpers
  const isLessonCompleted = (lessonId: string) => completedLessons.has(lessonId);
  const isUnitMetacognitionDone = (unitId: string) => completedUnits.has(unitId);

  const calculateUnitProgress = (unit: Unit) => {
    let completedCount = unit.lessons.filter(l => completedLessons.has(l.id)).length;
    if (completedUnits.has(unit.id)) completedCount += 1; // Bonus for metacognition
    const totalItems = unit.lessons.length + 1; // +1 for metacognition
    return (completedCount / totalItems) * 100;
  };

  const calculateTotalProgress = () => {
    const totalProgressSum = COURSE_DATA.reduce((acc, unit) => acc + calculateUnitProgress(unit), 0);
    return totalProgressSum / COURSE_DATA.length;
  };

  // Actions
  const handleEnterUnit = (unitId: string) => {
    setActiveUnitId(unitId);
    const unit = COURSE_DATA.find(u => u.id === unitId);
    // Default to first incomplete lesson or first lesson
    if (unit) {
      const firstIncomplete = unit.lessons.find(l => !completedLessons.has(l.id));
      setActiveLessonId(firstIncomplete ? firstIncomplete.id : unit.lessons[0].id);
    }
    setView('unit');
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (!completedLessons.has(lessonId)) {
      setCompletedLessons(prev => new Set(prev).add(lessonId));
      triggerCelebration();
    }
  };

  const handleCompleteUnit = (unitId: string) => {
     if (!completedUnits.has(unitId)) {
       setCompletedUnits(prev => new Set(prev).add(unitId));
       triggerCelebration();
     }
  };

  const triggerCelebration = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      {showConfetti && <Confetti />}

      {/* HEADER */}
      <header className="sticky top-0 z-30 glass border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('dashboard')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <Music size={24} />
            </div>
            <div>
               <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">Aula Musical 6º</h1>
               <span className="text-xs text-indigo-500 dark:text-indigo-400 font-semibold uppercase hidden sm:inline-block">El Ritmo del Aprendizaje</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end w-48">
              <div className="flex justify-between w-full text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">
                <span>Curso Completo</span>
                <span>{Math.round(calculateTotalProgress())}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-700" style={{ width: `${calculateTotalProgress()}%` }}></div>
              </div>
            </div>
            
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        
        {/* VIEW: DASHBOARD */}
        {view === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center py-10">
              <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                ¡Hola, Artista! 👋
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Bienvenido a tu espacio de creación musical. Elige tu proyecto y empieza a crear.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {COURSE_DATA.map((unit) => (
                <UnitCard 
                  key={unit.id} 
                  unit={unit} 
                  progress={calculateUnitProgress(unit)}
                  onClick={() => handleEnterUnit(unit.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW: UNIT */}
        {view === 'unit' && currentUnit && (
          <div className="flex flex-col lg:flex-row gap-8 h-full animate-fade-in">
            
            {/* SIDEBAR */}
            <aside className="w-full lg:w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                <button 
                  onClick={() => setView('dashboard')}
                  className="flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-4"
                >
                  <ChevronLeft size={16} className="mr-1" /> Volver al Tablero
                </button>

                <div className="glass rounded-2xl p-6 shadow-sm border border-white/40 dark:border-white/10">
                  <div className={`inline-flex p-3 rounded-xl ${currentUnit.colorTheme.primary} text-white mb-4 shadow-lg`}>
                    {getIcon(currentUnit.icon, { size: 24 })}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-1">{currentUnit.title}</h2>
                  <p className={`text-sm font-medium ${currentUnit.colorTheme.text}`}>{currentUnit.subtitle}</p>

                  <div className="mt-8 space-y-2">
                    {currentUnit.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                          activeLessonId === lesson.id 
                            ? 'bg-white dark:bg-slate-700 shadow-md ring-2 ring-indigo-500/20' 
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                            ${isLessonCompleted(lesson.id) 
                              ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' 
                              : activeLessonId === lesson.id 
                                ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300'
                                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}
                          `}>
                            {isLessonCompleted(lesson.id) ? <CheckCircle size={16} /> : lesson.id.split('.')[1]}
                          </div>
                          <span className={`text-sm font-medium ${activeLessonId === lesson.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                            {lesson.title}
                          </span>
                        </div>
                        {activeLessonId === lesson.id && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>}
                      </button>
                    ))}

                    <div className="border-t border-slate-200 dark:border-slate-700 my-2 pt-2"></div>
                    
                    {/* Metacognition Link */}
                    <button
                        onClick={() => setActiveLessonId('meta')}
                        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                          activeLessonId === 'meta' 
                            ? 'bg-white dark:bg-slate-700 shadow-md ring-2 ring-yellow-500/20' 
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                         <div className="flex items-center gap-3">
                          <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                            ${isUnitMetacognitionDone(currentUnit.id)
                              ? 'bg-yellow-100 text-yellow-600' 
                              : 'bg-slate-100 text-slate-500'}
                          `}>
                            <Award size={16} />
                          </div>
                          <span className={`text-sm font-medium ${activeLessonId === 'meta' ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                            Reflexión Final
                          </span>
                        </div>
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* CONTENT AREA */}
            <section className="flex-1">
              {activeLessonId === 'meta' ? (
                 <div className="animate-fade-in-up">
                   <MetacognitionForm 
                     onComplete={() => handleCompleteUnit(currentUnit.id)} 
                     isCompleted={isUnitMetacognitionDone(currentUnit.id)}
                   />
                 </div>
              ) : currentLesson ? (
                <div key={currentLesson.id} className="space-y-6 max-w-3xl mx-auto">
                  
                  <div className="mb-8">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white dark:bg-slate-800 ${currentUnit.colorTheme.text} shadow-sm mb-3`}>
                      Lección {currentLesson.id}
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">{currentLesson.title}</h1>
                  </div>

                  {/* 1. IDEA KEY CARD */}
                  <ContentCard 
                    title="Idea Clave" 
                    icon={<Lightbulb size={20} />} 
                    colorClass="bg-amber-500 text-amber-600"
                    delay="0.1s"
                  >
                    <h5 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">{currentLesson.ideaKey.title}</h5>
                    <p>{currentLesson.ideaKey.content}</p>
                  </ContentCard>

                  {/* 2. TOOL CARD */}
                  <ContentCard 
                    title="Herramienta Digital" 
                    icon={<Laptop2 size={20} />} 
                    colorClass="bg-blue-500 text-blue-600"
                    delay="0.2s"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-lg">
                        {getIcon(currentLesson.tool.iconType, { size: 24, className: 'text-slate-600 dark:text-slate-300' })}
                      </div>
                      <div>
                        <h5 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{currentLesson.tool.name}</h5>
                        <p>{currentLesson.tool.description}</p>
                      </div>
                    </div>
                  </ContentCard>

                  {/* 3. ACTIVITY CARD */}
                  <ContentCard 
                    title="Actividad Práctica" 
                    icon={<Dumbbell size={20} />} 
                    colorClass="bg-purple-500 text-purple-600"
                    delay="0.3s"
                  >
                     <h5 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">{currentLesson.activity.title}</h5>
                     <ul className="space-y-3">
                       {currentLesson.activity.instructions.map((step, idx) => (
                         <li key={idx} className="flex gap-3">
                           <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 flex items-center justify-center text-xs font-bold mt-0.5">
                             {idx + 1}
                           </span>
                           <span>{step}</span>
                         </li>
                       ))}
                     </ul>
                  </ContentCard>

                  {/* 4. QUIZ CARD */}
                  <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <QuizCard 
                      question={currentLesson.quiz.question}
                      options={currentLesson.quiz.options}
                      correctIndex={currentLesson.quiz.correctIndex}
                      isCompleted={isLessonCompleted(currentLesson.id)}
                      onComplete={() => handleCompleteLesson(currentLesson.id)}
                    />
                  </div>

                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">Selecciona una lección</div>
              )}
            </section>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;