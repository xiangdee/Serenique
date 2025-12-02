import { CATEGORIZED_AFFIRMATIONS } from '@/app/datas/affirmations';
import MOODS from '@/app/datas/mood';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Share } from 'react-native';

const INSIGHTS = [
  "Your soul already knows the way; the mind is just learning to listen.",
  "Where your breath slows, your truth begins.",
  "Even the moon takes time to become whole again.",
  "You are a universe learning how to shine through human skin.",
  "Your spirit grows in the quiet places you once avoided.",
  "You are the prayer your ancestors whispered into the wind.",
  "Peace is not found—it is remembered.",
  "The light you seek is already inside you, waiting for silence.",
  "Every ending is a door disguised as a wall.",
  "What you release creates space for what is meant for you.",
  "Your energy is a language long before your words arrive.",
  "Healing begins when your heart stops rushing your soul.",
  "You are blooming in ways you cannot yet understand.",
  "There is divinity in your breath, in your stillness, in your becoming.",
  "Even the stars rest before they rise again.",
  "Your spirit is learning to trust the places your feet have not yet touched.",
  "Soft hearts often carry the strongest light.",
  "Nothing meant for you will ever require you to betray yourself.",
  "You are not behind; you are unfolding.",
  "The universe rearranges itself the moment you choose yourself."
];

interface Goal {
  id: string;
  text: string;
  completed: boolean;
  type: 'daily' | 'weekly';
}

interface MoodEntry {
  moodId: string;
  note: string;
}

export interface AppContextType {
  currentView: string;
  todayAffirmation: string;
  moodHistory: { [date: string]: MoodEntry };
  goals: Goal[];
  savedAffirmations: string[];
  currentCategory: string;
  dailyInsight: string;
  streak: number;
  loading: boolean;

  getTodayDate: () => string;
  setCurrentView: (view: string) => void;
  setCategory: (category: string) => void;
  
  saveMood: (moodId: string, note?: string) => Promise<void>;
  getTodayMoodData: () => MoodEntry | undefined;
  
  shareAffirmation: (text: string) => void;
  toggleFavoriteAffirmation: (text: string) => Promise<void>;
  
  addGoal: (text: string, type: 'daily' | 'weekly') => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;

  MOODS: any[];
  CATEGORIES: string[];
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentView, setCurrentView] = useState('affirmation');
  const [loading, setLoading] = useState(true);

  const [todayAffirmation, setTodayAffirmation] = useState('');
  const [currentCategory, setCurrentCategory] = useState('General');
  const [dailyInsight, setDailyInsight] = useState('');
  
  const [moodHistory, setMoodHistory] = useState<{ [date: string]: MoodEntry }>({});
  const [savedAffirmations, setSavedAffirmations] = useState<string[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!loading) {
      const pool = CATEGORIZED_AFFIRMATIONS[currentCategory] || CATEGORIZED_AFFIRMATIONS['General'];
      const random = pool[Math.floor(Math.random() * pool.length)];
      setTodayAffirmation(random);
    }
  }, [currentCategory]);

  const loadData = async () => {
    try {
      const today = getTodayDate();

      const [savedMoods, savedFavs, savedGoals] = await Promise.all([
        AsyncStorage.getItem('moodHistory'),
        AsyncStorage.getItem('savedAffirmations'),
        AsyncStorage.getItem('goals'),
      ]);

      if (savedMoods) {
        const parsedMoods = JSON.parse(savedMoods);
        setMoodHistory(parsedMoods);
        calculateStreak(parsedMoods);
      }
      if (savedFavs) setSavedAffirmations(JSON.parse(savedFavs));
      if (savedGoals) setGoals(JSON.parse(savedGoals));

      const savedDate = await AsyncStorage.getItem('lastOpenDate');
      
      if (savedDate === today) {
        const storedAffirmation = await AsyncStorage.getItem('todayAffirmation');
        const storedInsight = await AsyncStorage.getItem('dailyInsight');
        setTodayAffirmation(storedAffirmation || CATEGORIZED_AFFIRMATIONS['General'][0]);
        setDailyInsight(storedInsight || INSIGHTS[0]);
      } else {
        const newAffirmation = CATEGORIZED_AFFIRMATIONS['General'][Math.floor(Math.random() * CATEGORIZED_AFFIRMATIONS['General'].length)];
        const newInsight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];
        
        setTodayAffirmation(newAffirmation);
        setDailyInsight(newInsight);
        
        await AsyncStorage.multiSet([
          ['todayAffirmation', newAffirmation],
          ['dailyInsight', newInsight],
          ['lastOpenDate', today]
        ]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const calculateStreak = (history: { [date: string]: any }) => {
    const today = new Date();
    let currentStreak = 0;
    
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      if (history[dateStr]) {
        currentStreak++;
      } else if (i === 0) {
        continue; 
      } else {
        break; 
      }
    }
    setStreak(currentStreak);
  };

  const getTodayDate = () => new Date().toISOString().split('T')[0];

  const saveMood = async (moodId: string, note: string = '') => {
    const today = getTodayDate();
    const entry: MoodEntry = { moodId, note };
    const updated = { ...moodHistory, [today]: entry };
    
    setMoodHistory(updated);
    calculateStreak(updated);
    await AsyncStorage.setItem('moodHistory', JSON.stringify(updated));
  };

  const getTodayMoodData = () => {
    const today = getTodayDate();
    const data = moodHistory[today];
    if (typeof data === 'string') return { moodId: data, note: '' };
    return data;
  };

  const shareAffirmation = async (text: string) => {
    try {
      await Share.share({ message: `Daily Affirmation: "${text}" ✨` });
    } catch (error) { 
      console.log(error); 
    }
  };

  // FIXED: This is the corrected toggleFavoriteAffirmation function
  const toggleFavoriteAffirmation = async (text: string) => {
    try {
      let updated: string[];
      
      if (savedAffirmations.includes(text)) {
        // Remove from saved
        updated = savedAffirmations.filter(t => t !== text);
      } else {
        // Add to saved
        updated = [...savedAffirmations, text];
      }
      
      // Update state
      setSavedAffirmations(updated);
      
      // Persist to storage
      await AsyncStorage.setItem('savedAffirmations', JSON.stringify(updated));
      
      console.log('Affirmation saved successfully:', updated.length);
    } catch (error) {
      console.error('Error saving affirmation:', error);
    }
  };

  const addGoal = async (text: string, type: 'daily' | 'weekly') => {
    const newGoal: Goal = { id: Date.now().toString(), text, completed: false, type };
    const updated = [...goals, newGoal];
    setGoals(updated);
    await AsyncStorage.setItem('goals', JSON.stringify(updated));
  };

  const toggleGoal = async (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g);
    setGoals(updated);
    await AsyncStorage.setItem('goals', JSON.stringify(updated));
  };

  const deleteGoal = async (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    await AsyncStorage.setItem('goals', JSON.stringify(updated));
  };

  const value = {
    currentView, setCurrentView,
    todayAffirmation, savedAffirmations,
    moodHistory, getTodayMoodData, saveMood,
    goals, addGoal, toggleGoal, deleteGoal,
    currentCategory, setCategory: setCurrentCategory,
    dailyInsight,
    streak,
    loading,
    shareAffirmation, toggleFavoriteAffirmation,
    MOODS,
    CATEGORIES: Object.keys(CATEGORIZED_AFFIRMATIONS),
    getTodayDate
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};