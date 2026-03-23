import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  Scale, 
  Calculator, 
  Dumbbell, 
  Utensils, 
  TrendingUp, 
  ChevronRight, 
  Moon, 
  Sun, 
  Languages,
  Plus,
  Trash2,
  BrainCircuit,
  Loader2,
  Camera,
  RefreshCcw,
  Check,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Play,
  Square,
  Clock,
  Cloud,
  MapPin,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Language, translations } from './types';
import { getHealthTips, analyzeFoodImage } from './services/geminiService';
import { fetchWeather, WeatherData } from './services/weatherService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types & Constants ---

interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

type Tab = 'dashboard' | 'weight' | 'calculator' | 'workouts' | 'meals';

// --- Components ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [lang, setLang] = useState<Language>('ar');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>(() => {
    const saved = localStorage.getItem('weightEntries');
    return saved ? JSON.parse(saved) : [];
  });
  const [dailyCalories, setDailyCalories] = useState<number>(() => {
    const saved = localStorage.getItem('dailyCalories');
    return saved ? Number(saved) : 2000;
  });
  const [aiTips, setAiTips] = useState<string>('');
  const [isLoadingTips, setIsLoadingTips] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isFetchingWeather, setIsFetchingWeather] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const getPosition = () => {
      if ("geolocation" in navigator) {
        setIsFetchingWeather(true);
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const data = await fetchWeather(position.coords.latitude, position.coords.longitude, lang);
              setWeather(data);
            } catch (err) {
              console.error("Weather fetch failed:", err);
            } finally {
              setIsFetchingWeather(false);
            }
          },
          (error) => {
            console.error("Geolocation error:", error);
            setIsFetchingWeather(false);
          }
        );
      }
    };
    getPosition();
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('weightEntries', JSON.stringify(weightEntries));
  }, [weightEntries]);

  useEffect(() => {
    localStorage.setItem('dailyCalories', dailyCalories.toString());
  }, [dailyCalories]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleGetAiTips = async () => {
    setIsLoadingTips(true);
    const tips = await getHealthTips(
      weightEntries.map(e => ({ date: e.date, weight: e.weight })),
      dailyCalories,
      lang
    );
    setAiTips(tips);
    setIsLoadingTips(false);
  };

  const weightChange = useMemo(() => {
    if (weightEntries.length < 2) return 0;
    const latest = weightEntries[weightEntries.length - 1].weight;
    const first = weightEntries[0].weight;
    return Number((latest - first).toFixed(1));
  }, [weightEntries]);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      isDarkMode ? "bg-[#0a0a0a] text-white" : "bg-[#f5f5f5] text-[#1a1a1a]"
    )} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center font-bold text-xl">
            A
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">{t.appTitle}</h1>
            <p className="text-xs opacity-50">{t.headerSubtitle}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="relative group">
            <button className="p-2 rounded-full hover:bg-black/5 transition-colors">
              <Languages size={20} />
            </button>
            <div className="absolute right-0 top-full mt-2 hidden group-hover:block bg-white dark:bg-[#1a1a1a] shadow-xl rounded-2xl border border-black/5 p-2 min-w-[120px]">
              {(Object.keys(translations) as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-xl text-sm transition-colors",
                    lang === l ? "bg-black text-white" : "hover:bg-black/5"
                  )}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6 pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <StatCard 
                  label={t.caloriesLabel} 
                  value={dailyCalories} 
                  icon={<Activity className="text-emerald-500" />} 
                  isDarkMode={isDarkMode}
                />
                <StatCard 
                  label={t.weightLabel} 
                  value={`${weightChange > 0 ? '+' : ''}${weightChange} kg`} 
                  icon={<TrendingUp className="text-blue-500" />} 
                  isDarkMode={isDarkMode}
                />
                <StatCard 
                  label={t.workoutsLabel} 
                  value="12" 
                  icon={<Dumbbell className="text-orange-500" />} 
                  isDarkMode={isDarkMode}
                />
                <StatCard 
                  label={t.streakLabel} 
                  value="5" 
                  icon={<Activity className="text-red-500" />} 
                  isDarkMode={isDarkMode}
                />
              </div>

              {/* Weather Widget */}
              <div className={cn("pro-card overflow-hidden relative", isDarkMode ? "bg-[#1a1a1a] border-white/5" : "bg-white")}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold flex items-center gap-2 text-sm">
                    <Cloud size={16} className="text-blue-400" /> {t.weather}
                  </h3>
                  {weather && (
                    <div className="flex items-center gap-1 text-[10px] opacity-50 font-bold uppercase tracking-wider">
                      <MapPin size={10} /> {weather.city}
                    </div>
                  )}
                </div>

                {isFetchingWeather ? (
                  <div className="flex items-center justify-center py-4 gap-2 opacity-50">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="text-xs font-bold">{t.fetchingWeather}</span>
                  </div>
                ) : weather ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold tracking-tighter">{weather.temp}°C</div>
                      <div className="text-xs font-medium opacity-60">{weather.condition}</div>
                    </div>
                    <div className="p-3 bg-blue-500/10 rounded-2xl">
                      <Navigation size={24} className="text-blue-500" />
                    </div>
                  </div>
                ) : (
                  <div className="text-xs opacity-50 italic py-2">{t.weatherError}</div>
                )}
              </div>

              {/* Progress Card */}
              <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <TrendingUp size={18} /> {t.progressTitle}
                </h3>
                <div className="h-4 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden mb-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '65%' }}
                    className="h-full bg-emerald-500"
                  />
                </div>
                <p className="text-sm opacity-60">{t.progressText[1]}</p>
              </div>

              {/* AI Tips Card */}
              <div className={cn("pro-card bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none")}>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <BrainCircuit size={18} /> {t.aiTips}
                </h3>
                {aiTips ? (
                  <div className="text-sm leading-relaxed whitespace-pre-line opacity-90">
                    {aiTips}
                  </div>
                ) : (
                  <p className="text-sm opacity-80 mb-4">{t.getAiTips}</p>
                )}
                <button 
                  onClick={handleGetAiTips}
                  disabled={isLoadingTips}
                  className="mt-4 w-full py-3 bg-white/20 hover:bg-white/30 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  {isLoadingTips ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
                  {t.getAiTips}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'weight' && (
            <motion.div
              key="weight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <WeightTracker 
                entries={weightEntries} 
                onAdd={(w) => setWeightEntries([...weightEntries, { id: Date.now().toString(), date: new Date().toLocaleDateString(), weight: w }])}
                onDelete={(id) => setWeightEntries(weightEntries.filter(e => e.id !== id))}
                t={t}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {activeTab === 'calculator' && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <CalorieCalculator 
                onResult={(cal) => setDailyCalories(cal)} 
                t={t}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {activeTab === 'workouts' && (
            <motion.div
              key="workouts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <WorkoutsSection t={t} isDarkMode={isDarkMode} />
            </motion.div>
          )}

          {activeTab === 'meals' && (
            <motion.div
              key="meals"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <FoodAnalyzer t={t} isDarkMode={isDarkMode} lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md glass-panel rounded-[2.5rem] p-2 flex items-center justify-between shadow-2xl border-black/5">
        <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Activity />} label={t.nav.dashboard} />
        <NavButton active={activeTab === 'weight'} onClick={() => setActiveTab('weight')} icon={<Scale />} label={t.nav.weightTracker} />
        <NavButton active={activeTab === 'calculator'} onClick={() => setActiveTab('calculator')} icon={<Calculator />} label={t.nav.calorieCalculator} />
        <NavButton active={activeTab === 'workouts'} onClick={() => setActiveTab('workouts')} icon={<Dumbbell />} label={t.nav.workouts} />
        <NavButton active={activeTab === 'meals'} onClick={() => setActiveTab('meals')} icon={<Utensils />} label={t.nav.meals} />
      </nav>
    </div>
  );
}

// --- Sub-components ---

function StatCard({ label, value, icon, isDarkMode }: { label: string, value: string | number, icon: React.ReactNode, isDarkMode: boolean }) {
  return (
    <div className={cn("pro-card flex flex-col items-center text-center", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
      <div className="mb-2">{icon}</div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      <div className="text-[10px] uppercase tracking-wider opacity-50 font-bold">{label}</div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all",
        active ? "bg-black text-white scale-110 shadow-lg" : "text-black/40 hover:text-black/60"
      )}
    >
      {icon}
      {/* <span className="text-[8px] mt-1 font-bold">{label}</span> */}
    </button>
  );
}

function WeightTracker({ entries, onAdd, onDelete, t, isDarkMode }: { entries: WeightEntry[], onAdd: (w: number) => void, onDelete: (id: string) => void, t: any, isDarkMode: boolean }) {
  const [input, setInput] = useState('');

  const chartData = useMemo(() => entries.map(e => ({ name: e.date, weight: e.weight })), [entries]);

  return (
    <div className="space-y-6">
      <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
        <h3 className="font-bold mb-4">{t.weightTitle}</h3>
        <div className="flex gap-2">
          <input 
            type="number" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.weightPlaceholder}
            className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
          />
          <button 
            onClick={() => { if(input) { onAdd(Number(input)); setInput(''); } }}
            className="pro-button bg-black text-white"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {entries.length > 0 && (
        <div className={cn("pro-card h-64", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#ffffff10" : "#00000010"} />
              <XAxis dataKey="name" hide />
              <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  backgroundColor: isDarkMode ? '#1a1a1a' : '#fff',
                  color: isDarkMode ? '#fff' : '#000'
                }} 
              />
              <Area type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-widest opacity-40 px-2">{t.history}</h4>
        {entries.slice().reverse().map((entry) => (
          <div key={entry.id} className={cn("pro-card py-3 flex items-center justify-between", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
            <div>
              <div className="font-bold">{entry.weight} kg</div>
              <div className="text-[10px] opacity-50">{entry.date}</div>
            </div>
            <button 
              onClick={() => onDelete(entry.id)}
              className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalorieCalculator({ onResult, t, isDarkMode }: { onResult: (cal: number) => void, t: any, isDarkMode: boolean }) {
  const [formData, setFormData] = useState({
    age: '',
    weight: '',
    height: '',
    gender: 'male',
    activity: '1.2'
  });
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const { age, weight, height, gender, activity } = formData;
    if (!age || !weight || !height) return;

    let bmr;
    if (gender === 'male') {
      bmr = 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + 5;
    } else {
      bmr = 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) - 161;
    }

    const tdee = Math.round(bmr * Number(activity));
    setResult(tdee);
    onResult(tdee);
  };

  return (
    <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
      <h3 className="font-bold mb-6">{t.calcTitle}</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input 
            type="number" 
            placeholder={t.age} 
            className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
            value={formData.age}
            onChange={e => setFormData({...formData, age: e.target.value})}
          />
          <input 
            type="number" 
            placeholder={t.weight} 
            className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
            value={formData.weight}
            onChange={e => setFormData({...formData, weight: e.target.value})}
          />
        </div>
        <input 
          type="number" 
          placeholder={t.height} 
          className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
          value={formData.height}
          onChange={e => setFormData({...formData, height: e.target.value})}
        />
        <select 
          className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
          value={formData.gender}
          onChange={e => setFormData({...formData, gender: e.target.value})}
        >
          <option value="male">{t.male}</option>
          <option value="female">{t.female}</option>
        </select>
        <select 
          className={cn("pro-input", isDarkMode && "bg-white/5 border-white/10 text-white")}
          value={formData.activity}
          onChange={e => setFormData({...formData, activity: e.target.value})}
        >
          <option value="1.2">{t.sedentary}</option>
          <option value="1.55">{t.moderate}</option>
          <option value="1.725">{t.active}</option>
          <option value="1.9">{t.veryActive}</option>
        </select>
        
        <button 
          onClick={calculate}
          className="w-full pro-button bg-black text-white font-bold"
        >
          {t.calcBtn}
        </button>

        {result && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 p-6 bg-emerald-500 text-white rounded-3xl text-center"
          >
            <div className="text-4xl font-bold">{result}</div>
            <div className="text-xs uppercase font-bold tracking-widest opacity-80 mt-1">kcal / day</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function FoodAnalyzer({ t, isDarkMode, lang }: { t: any, isDarkMode: boolean, lang: Language }) {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const analyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    const result = await analyzeFoodImage(image, lang);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
      <h3 className="font-bold mb-6 flex items-center gap-2">
        <Camera size={18} /> {t.foodRecognition}
      </h3>

      {!image && !stream && (
        <button 
          onClick={startCamera}
          className="w-full aspect-square rounded-3xl bg-black/5 dark:bg-white/5 flex flex-col items-center justify-center gap-4 hover:bg-black/10 transition-colors"
        >
          <Camera size={48} className="opacity-20" />
          <span className="font-bold opacity-50">{t.takePhoto}</span>
        </button>
      )}

      {stream && !image && (
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-black">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={capture}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-white flex items-center justify-center"
          >
            <div className="w-12 h-12 bg-white rounded-full" />
          </button>
        </div>
      )}

      {image && (
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden">
            <img src={image} className="w-full h-full object-cover" />
            {!analysis && (
              <button 
                onClick={() => { setImage(null); startCamera(); }}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full backdrop-blur-md"
              >
                <RefreshCcw size={20} />
              </button>
            )}
          </div>

          {!analysis ? (
            <button 
              onClick={analyze}
              disabled={isAnalyzing}
              className="w-full pro-button bg-black text-white font-bold flex items-center justify-center gap-2"
            >
              {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : <BrainCircuit size={20} />}
              {isAnalyzing ? t.analyzing : t.foodRecognition}
            </button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <h4 className="font-bold text-emerald-600 flex items-center gap-2 mb-2">
                  <Check size={16} /> {t.caloriesFound}
                </h4>
                <div className="text-sm opacity-80 whitespace-pre-line leading-relaxed">
                  {analysis}
                </div>
              </div>
              <button 
                onClick={() => { setImage(null); setAnalysis(null); startCamera(); }}
                className="w-full pro-button border border-black/10 font-bold"
              >
                {t.retake}
              </button>
            </div>
          )}
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

function WorkoutsSection({ t, isDarkMode }: { t: any, isDarkMode: boolean }) {
  const workouts = [
    { id: 1, name: "Pushups", reps: "3x15", icon: <Dumbbell className="text-blue-500" /> },
    { id: 2, name: "Squats", reps: "4x20", icon: <Activity className="text-emerald-500" /> },
    { id: 3, name: "Plank", reps: "3x60s", icon: <TrendingUp className="text-orange-500" /> },
    { id: 4, name: "Running", reps: "5km", icon: <Activity className="text-red-500" /> },
  ];

  return (
    <div className="space-y-6">
      <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
        <h3 className="font-bold mb-6 flex items-center gap-2">
          <Dumbbell size={18} /> {t.workoutList}
        </h3>
        <div className="space-y-4">
          {workouts.map(w => (
            <div key={w.id} className="flex items-center justify-between p-4 bg-black/5 dark:bg-white/5 rounded-2xl">
              <div className="flex items-center gap-4">
                {w.icon}
                <div>
                  <div className="font-bold">{w.name}</div>
                  <div className="text-xs opacity-50">{w.reps}</div>
                </div>
              </div>
              <button className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors">
                <Play size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <AlarmSection t={t} isDarkMode={isDarkMode} />
    </div>
  );
}

function AlarmSection({ t, isDarkMode }: { t: any, isDarkMode: boolean }) {
  const [time, setTime] = useState("00:00");
  const [isSilent, setIsSilent] = useState(false);
  const [selectedSound, setSelectedSound] = useState("classic");
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRinging, setIsRinging] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const sounds = {
    classic: "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg",
    digital: "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg",
    nature: "https://actions.google.com/sounds/v1/water/rain_heavy_loud.ogg",
    energetic: "https://actions.google.com/sounds/v1/impacts/crash_metal.ogg"
  };

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      setIsRinging(true);
      if (!isSilent && audioRef.current) {
        audioRef.current.play();
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isSilent]);

  const startTimer = () => {
    const [mins, secs] = time.split(':').map(Number);
    const totalSecs = (mins || 0) * 60 + (secs || 0);
    if (totalSecs > 0) {
      setTimeLeft(totalSecs);
      setIsActive(true);
      setIsRinging(false);
    }
  };

  const stopAlarm = () => {
    setIsRinging(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m.toString().padStart(2, '0')}:${rs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={cn("pro-card", isDarkMode && "bg-[#1a1a1a] border-white/5")}>
      <h3 className="font-bold mb-6 flex items-center gap-2">
        <Clock size={18} /> {t.alarm}
      </h3>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-4xl font-mono font-bold tracking-tighter">
            {isActive ? formatTime(timeLeft) : (
              <input 
                type="text" 
                value={time} 
                onChange={(e) => setTime(e.target.value)}
                className="bg-transparent border-none focus:outline-none w-32"
                placeholder="00:00"
              />
            )}
          </div>
          <button 
            onClick={() => setIsSilent(!isSilent)}
            className={cn(
              "p-3 rounded-2xl transition-colors",
              isSilent ? "bg-red-500 text-white" : "bg-black/5 dark:bg-white/5"
            )}
          >
            {isSilent ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(sounds) as Array<keyof typeof sounds>).map(s => (
            <button 
              key={s}
              onClick={() => setSelectedSound(s)}
              className={cn(
                "py-2 px-4 rounded-xl text-xs font-bold transition-colors",
                selectedSound === s ? "bg-black text-white" : "bg-black/5 dark:bg-white/5"
              )}
            >
              {t.famousSounds[s]}
            </button>
          ))}
        </div>

        {isRinging ? (
          <motion.button 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            onClick={stopAlarm}
            className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2"
          >
            <BellOff size={20} /> {t.stopAlarm}
          </motion.button>
        ) : (
          <button 
            onClick={isActive ? () => setIsActive(false) : startTimer}
            className={cn(
              "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors",
              isActive ? "bg-orange-500 text-white" : "bg-black text-white"
            )}
          >
            {isActive ? <Square size={20} /> : <Play size={20} />}
            {isActive ? t.stopAlarm : t.setAlarm}
          </button>
        )}
      </div>

      <audio ref={audioRef} src={sounds[selectedSound as keyof typeof sounds]} loop />
    </div>
  );
}
