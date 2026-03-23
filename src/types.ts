export type Language = 'ar' | 'en' | 'es' | 'fr' | 'de' | 'it';

export interface Translation {
  appTitle: string;
  headerSubtitle: string;
  nav: {
    dashboard: string;
    weightTracker: string;
    calorieCalculator: string;
    workouts: string;
    meals: string;
  };
  caloriesLabel: string;
  weightLabel: string;
  workoutsLabel: string;
  streakLabel: string;
  progressTitle: string;
  progressText: string[];
  weightTitle: string;
  addWeightBtn: string;
  calcTitle: string;
  calcBtn: string;
  age: string;
  weight: string;
  height: string;
  gender: string;
  activity: string;
  male: string;
  female: string;
  sedentary: string;
  moderate: string;
  active: string;
  veryActive: string;
  weightPlaceholder: string;
  history: string;
  aiTips: string;
  getAiTips: string;
  foodRecognition: string;
  captureFood: string;
  analyzing: string;
  caloriesFound: string;
  takePhoto: string;
  retake: string;
  alarm: string;
  setAlarm: string;
  stopAlarm: string;
  silentMode: string;
  selectSound: string;
  workoutList: string;
  startWorkout: string;
  finishWorkout: string;
  timeRemaining: string;
  famousSounds: {
    classic: string;
    digital: string;
    nature: string;
    energetic: string;
  };
  weather: string;
  temperature: string;
  condition: string;
  location: string;
  fetchingWeather: string;
  weatherError: string;
}

export const translations: Record<Language, Translation> = {
  ar: {
    appTitle: "🏆 الرياضي الاحترافي",
    headerSubtitle: "تتبع كامل + حسابات ذكية",
    nav: {
      dashboard: "📊 لوحة التحكم",
      weightTracker: "⚖️ تتبع الوزن",
      calorieCalculator: "🔢 حاسبة السعرات",
      workouts: "🏋️ التمارين",
      meals: "🍎 الوجبات"
    },
    caloriesLabel: "سعرات اليوم",
    weightLabel: "تغيير الوزن",
    workoutsLabel: "تمارين مكتملة",
    streakLabel: "يوم متتالي",
    progressTitle: "📈 تقدمك اليوم",
    progressText: ["ابدأ رحلتك اليوم!", "جيد 👍", "ممتاز! 🎉"],
    weightTitle: "⚖️ تتبع وزنك",
    addWeightBtn: "➕ إضافة وزن",
    calcTitle: "🔢 حاسبة السعرات اليومية",
    calcBtn: "حساب السعرات",
    age: "العمر",
    weight: "الوزن (كجم)",
    height: "الطول (سم)",
    gender: "الجنس",
    activity: "مستوى النشاط",
    male: "ذكر",
    female: "أنثى",
    sedentary: "قليل الحركة",
    moderate: "متوسط",
    active: "نشيط",
    veryActive: "رياضي جداً",
    weightPlaceholder: "وزنك الحالي (كجم)",
    history: "السجل",
    aiTips: "نصائح الذكاء الاصطناعي",
    getAiTips: "احصل على نصائح مخصصة",
    foodRecognition: "تحليل الطعام",
    captureFood: "صور طعامك",
    analyzing: "جاري التحليل...",
    caloriesFound: "السعرات المكتشفة",
    takePhoto: "التقط صورة",
    retake: "إعادة التصوير",
    alarm: "المنبه",
    setAlarm: "ضبط المنبه",
    stopAlarm: "إيقاف المنبه",
    silentMode: "الوضع الصامت",
    selectSound: "اختر النغمة",
    workoutList: "قائمة التمارين",
    startWorkout: "ابدأ التمرين",
    finishWorkout: "إنهاء التمرين",
    timeRemaining: "الوقت المتبقي",
    famousSounds: {
      classic: "كلاسيكي",
      digital: "رقمي",
      nature: "طبيعة",
      energetic: "حيوي"
    },
    weather: "حالة الطقس",
    temperature: "درجة الحرارة",
    condition: "الحالة",
    location: "الموقع",
    fetchingWeather: "جاري جلب الطقس...",
    weatherError: "خطأ في جلب الطقس"
  },
  en: {
    appTitle: "🏆 Athlete Pro",
    headerSubtitle: "Complete Tracking + Smart Calculator",
    nav: {
      dashboard: "📊 Dashboard",
      weightTracker: "⚖️ Weight Tracker",
      calorieCalculator: "🔢 Calorie Calculator",
      workouts: "🏋️ Workouts",
      meals: "🍎 Meals"
    },
    caloriesLabel: "Daily Calories",
    weightLabel: "Weight Change",
    workoutsLabel: "Workouts Done",
    streakLabel: "Day Streak",
    progressTitle: "📈 Today's Progress",
    progressText: ["Start your journey today!", "Good 👍", "Excellent! 🎉"],
    weightTitle: "⚖️ Track Your Weight",
    addWeightBtn: "➕ Add Weight",
    calcTitle: "🔢 Daily Calorie Calculator",
    calcBtn: "Calculate Calories",
    age: "Age",
    weight: "Weight (kg)",
    height: "Height (cm)",
    gender: "Gender",
    activity: "Activity Level",
    male: "Male",
    female: "Female",
    sedentary: "Sedentary",
    moderate: "Moderate",
    active: "Active",
    veryActive: "Very Active",
    weightPlaceholder: "Current weight (kg)",
    history: "History",
    aiTips: "AI Health Tips",
    getAiTips: "Get Personalized Tips",
    foodRecognition: "Food Analysis",
    captureFood: "Photo your food",
    analyzing: "Analyzing...",
    caloriesFound: "Calories Found",
    takePhoto: "Take Photo",
    retake: "Retake",
    alarm: "Alarm",
    setAlarm: "Set Alarm",
    stopAlarm: "Stop Alarm",
    silentMode: "Silent Mode",
    selectSound: "Select Sound",
    workoutList: "Workout List",
    startWorkout: "Start Workout",
    finishWorkout: "Finish Workout",
    timeRemaining: "Time Remaining",
    famousSounds: {
      classic: "Classic",
      digital: "Digital",
      nature: "Nature",
      energetic: "Energetic"
    },
    weather: "Weather",
    temperature: "Temperature",
    condition: "Condition",
    location: "Location",
    fetchingWeather: "Fetching weather...",
    weatherError: "Weather error"
  },
  es: {
    appTitle: "🏆 Atleta Pro",
    headerSubtitle: "Seguimiento Completo + Calculadora Inteligente",
    nav: {
      dashboard: "📊 Panel",
      weightTracker: "⚖️ Seguimiento de Peso",
      calorieCalculator: "🔢 Calculadora de Calorías",
      workouts: "🏋️ Entrenamientos",
      meals: "🍎 Comidas"
    },
    caloriesLabel: "Calorías Diarias",
    weightLabel: "Cambio de Peso",
    workoutsLabel: "Entrenamientos",
    streakLabel: "Racha de Días",
    progressTitle: "📈 Progreso de Hoy",
    progressText: ["¡Empieza hoy!", "Bien 👍", "¡Excelente! 🎉"],
    weightTitle: "⚖️ Sigue tu Peso",
    addWeightBtn: "➕ Añadir Peso",
    calcTitle: "🔢 Calculadora de Calorías",
    calcBtn: "Calcular Calorías",
    age: "Edad",
    weight: "Peso (kg)",
    height: "Altura (cm)",
    gender: "Género",
    activity: "Nivel de Actividad",
    male: "Masculino",
    female: "Femenino",
    sedentary: "Sedentario",
    moderate: "Moderado",
    active: "Activo",
    veryActive: "Muy Activo",
    weightPlaceholder: "Peso actual (kg)",
    history: "Historial",
    aiTips: "Consejos de IA",
    getAiTips: "Obtener Consejos",
    foodRecognition: "Análisis de Alimentos",
    captureFood: "Fotografía tu comida",
    analyzing: "Analizando...",
    caloriesFound: "Calorías Encontradas",
    takePhoto: "Tomar Foto",
    retake: "Volver a Tomar",
    alarm: "Alarma",
    setAlarm: "Configurar Alarma",
    stopAlarm: "Detener Alarma",
    silentMode: "Modo Silencioso",
    selectSound: "Seleccionar Sonido",
    workoutList: "Lista de Ejercicios",
    startWorkout: "Empezar Ejercicio",
    finishWorkout: "Terminar Ejercicio",
    timeRemaining: "Tiempo Restante",
    famousSounds: {
      classic: "Clásico",
      digital: "Digital",
      nature: "Naturaleza",
      energetic: "Enérgico"
    },
    weather: "Clima",
    temperature: "Temperatura",
    condition: "Condición",
    location: "Ubicación",
    fetchingWeather: "Obteniendo clima...",
    weatherError: "Error de clima"
  },
  fr: {
    appTitle: "🏆 Athlète Pro",
    headerSubtitle: "Suivi Complet + Calculateur Intelligent",
    nav: {
      dashboard: "📊 Tableau de Bord",
      weightTracker: "⚖️ Suivi du Poids",
      calorieCalculator: "🔢 Calculateur de Calories",
      workouts: "🏋️ Entraînements",
      meals: "🍎 Repas"
    },
    caloriesLabel: "Calories Quotidiennes",
    weightLabel: "Changement de Poids",
    workoutsLabel: "Entraînements Fait",
    streakLabel: "Série de Jours",
    progressTitle: "📈 Progrès d'Aujourd'hui",
    progressText: ["Commencez aujourd'hui!", "Bien 👍", "Excellent! 🎉"],
    weightTitle: "⚖️ Suivez votre Poids",
    addWeightBtn: "➕ Ajouter Poids",
    calcTitle: "🔢 Calculateur de Calories",
    calcBtn: "Calculer les Calories",
    age: "Âge",
    weight: "Poids (kg)",
    height: "Taille (cm)",
    gender: "Sexe",
    activity: "Niveau d'Activité",
    male: "Homme",
    female: "Femme",
    sedentary: "Sédentaire",
    moderate: "Modéré",
    active: "Actif",
    veryActive: "Très Actif",
    weightPlaceholder: "Poids actuel (kg)",
    history: "Historique",
    aiTips: "Conseils IA",
    getAiTips: "Obtenir des Conseils",
    foodRecognition: "Analyse des Aliments",
    captureFood: "Photographiez votre nourriture",
    analyzing: "Analyse en cours...",
    caloriesFound: "Calories Trouvées",
    takePhoto: "Prendre une Photo",
    retake: "Reprendre",
    alarm: "Alarme",
    setAlarm: "Régler l'Alarme",
    stopAlarm: "Arrêter l'Alarme",
    silentMode: "Mode Silencieux",
    selectSound: "Choisir la Sonnerie",
    workoutList: "Liste d'Entraînements",
    startWorkout: "Commencer l'Entraînement",
    finishWorkout: "Terminer l'Entraînement",
    timeRemaining: "Temps Restant",
    famousSounds: {
      classic: "Classique",
      digital: "Digital",
      nature: "Nature",
      energetic: "Énergique"
    },
    weather: "Météo",
    temperature: "Température",
    condition: "Condition",
    location: "Localisation",
    fetchingWeather: "Récupération météo...",
    weatherError: "Erreur météo"
  },
  de: {
    appTitle: "🏆 Athlet Pro",
    headerSubtitle: "Komplettes Tracking + Smarter Rechner",
    nav: {
      dashboard: "📊 Dashboard",
      weightTracker: "⚖️ Gewichts-Tracker",
      calorieCalculator: "🔢 Kalorienrechner",
      workouts: "🏋️ Workouts",
      meals: "🍎 Mahlzeiten"
    },
    caloriesLabel: "Tägliche Kalorien",
    weightLabel: "Gewichtsänderung",
    workoutsLabel: "Workouts Erledigt",
    streakLabel: "Tages-Streak",
    progressTitle: "📈 Heutiger Fortschritt",
    progressText: ["Beginne heute!", "Gut 👍", "Ausgezeichnet! 🎉"],
    weightTitle: "⚖️ Gewicht Verfolgen",
    addWeightBtn: "➕ Gewicht Hinzufügen",
    calcTitle: "🔢 Kalorienrechner",
    calcBtn: "Kalorien Berechnen",
    age: "Alter",
    weight: "Gewicht (kg)",
    height: "Größe (cm)",
    gender: "Geschlecht",
    activity: "Aktivitätslevel",
    male: "Männlich",
    female: "Weiblich",
    sedentary: "Sitzend",
    moderate: "Moderat",
    active: "Aktiv",
    veryActive: "Sehr Aktiv",
    weightPlaceholder: "Aktuelles Gewicht (kg)",
    history: "Verlauf",
    aiTips: "KI-Tipps",
    getAiTips: "Tipps Erhalten",
    foodRecognition: "Lebensmittelanalyse",
    captureFood: "Fotografiere dein Essen",
    analyzing: "Analysiere...",
    caloriesFound: "Gefundene Kalorien",
    takePhoto: "Foto Machen",
    retake: "Wiederholen",
    alarm: "Wecker",
    setAlarm: "Wecker Stellen",
    stopAlarm: "Wecker Stoppen",
    silentMode: "Lautlos-Modus",
    selectSound: "Ton Auswählen",
    workoutList: "Workout-Liste",
    startWorkout: "Workout Starten",
    finishWorkout: "Workout Beenden",
    timeRemaining: "Verbleibende Zeit",
    famousSounds: {
      classic: "Klassisch",
      digital: "Digital",
      nature: "Natur",
      energetic: "Energetisch"
    },
    weather: "Wetter",
    temperature: "Temperatur",
    condition: "Zustand",
    location: "Standort",
    fetchingWeather: "Wetter wird geladen...",
    weatherError: "Wetterfehler"
  },
  it: {
    appTitle: "🏆 Atleta Pro",
    headerSubtitle: "Tracciamento Completo + Calcolatore Intelligente",
    nav: {
      dashboard: "📊 Dashboard",
      weightTracker: "⚖️ Tracciamento Peso",
      calorieCalculator: "🔢 Calcolatore Calorie",
      workouts: "🏋️ Allenamenti",
      meals: "🍎 Pasti"
    },
    caloriesLabel: "Calorie Giornaliere",
    weightLabel: "Cambio Peso",
    workoutsLabel: "Allenamenti Fatti",
    streakLabel: "Serie di Giorni",
    progressTitle: "📈 Progressi di Oggi",
    progressText: ["Inizia oggi!", "Bene 👍", "Eccellente! 🎉"],
    weightTitle: "⚖️ Traccia il tuo Peso",
    addWeightBtn: "➕ Aggiungi Peso",
    calcTitle: "🔢 Calcolatore Calorie",
    calcBtn: "Calcola Calorie",
    age: "Età",
    weight: "Peso (kg)",
    height: "Altezza (cm)",
    gender: "Genere",
    activity: "Livello di Attività",
    male: "Maschio",
    female: "Femmina",
    sedentary: "Sedentario",
    moderate: "Moderato",
    active: "Attivo",
    veryActive: "Molto Attivo",
    weightPlaceholder: "Peso attuale (kg)",
    history: "Cronologia",
    aiTips: "Consigli IA",
    getAiTips: "Ottieni Consigli",
    foodRecognition: "Analisi del Cibo",
    captureFood: "Fotografa il tuo cibo",
    analyzing: "Analisi in corso...",
    caloriesFound: "Calorie Trovate",
    takePhoto: "Scatta Foto",
    retake: "Riprova",
    alarm: "Sveglia",
    setAlarm: "Imposta Sveglia",
    stopAlarm: "Ferma Sveglia",
    silentMode: "Modalità Silenziosa",
    selectSound: "Scegli Suoneria",
    workoutList: "Lista Allenamenti",
    startWorkout: "Inizia Allenamento",
    finishWorkout: "Finisci Allenamento",
    timeRemaining: "Tempo Rimanente",
    famousSounds: {
      classic: "Classico",
      digital: "Digitale",
      nature: "Natura",
      energetic: "Energico"
    },
    weather: "Meteo",
    temperature: "Temperatura",
    condition: "Condizione",
    location: "Posizione",
    fetchingWeather: "Recupero meteo...",
    weatherError: "Errore meteo"
  }
};
