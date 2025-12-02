import ThemeSwitch from '@/components/ThemeSwitch';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppContext } from '@/provider/AppProvider';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get("window");

export default function IndexScreen() {
  const {
    currentView, setCurrentView,
    todayAffirmation, shareAffirmation, toggleFavoriteAffirmation, savedAffirmations,
    saveMood, getTodayMoodData, MOODS,
    currentCategory, setCategory, CATEGORIES,
    goals, addGoal, toggleGoal, deleteGoal,
    streak, dailyInsight,
  } = useAppContext();

  const { theme, colorScheme, setTheme } = useColorScheme();

  const isDarkTheme = colorScheme === "dark";

  const toggleTheme = () => {
    setTheme(isDarkTheme ? "light" : "dark");
  };

  // We override the navigation theme with our local toggle for this example
  const { colors } = useTheme();
  const todayData = getTodayMoodData();
  const [noteText, setNoteText] = useState(todayData?.note || '');
  const [newGoalText, setNewGoalText] = useState('');
  const [showGoalInput, setShowGoalInput] = useState(false);

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const formattedDate = new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' });

  // Handle Mood Save with Note
  const handleMoodSelect = (moodId: string) => {
    saveMood(moodId, noteText);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* 🟢 HEADER SECTION */}
        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.headerContainer}>
          <View>
            <Text style={[styles.greetingText, { color: colors.text }]}>{getGreeting()},</Text>
            <Text style={[styles.dateSubtext, { color: colors.primary }]}>{formattedDate}</Text>
          </View>
          <View style={styles.headerRight}>
             {/* Theme Switch */}
             <ThemeSwitch isDark={isDarkTheme} toggleTheme={toggleTheme} />
             <View style={[styles.profileButton, { backgroundColor: colors.card, borderColor: colors.border }]}>
               <Ionicons name="person" size={20} color={colors.primary} />
             </View>
          </View>
        </Animated.View>

        {/* 🔵 TABS */}
        <View style={[styles.tabContainer, { backgroundColor: isDarkTheme ? '#333' : '#eef2f6' }]}>
          {["affirmation", "mood", "goals"].map((tab) => (
             <TouchableOpacity
               key={tab}
               onPress={() => setCurrentView(tab)}
               style={[styles.tabButton, currentView === tab && { backgroundColor: colors.card, shadowOpacity: 0.1 }]}
             >
               <Text style={[styles.tabText, { color: currentView === tab ? colors.primary : '#888', fontWeight: currentView === tab ? '700' : '500' }]}>
                 {tab.charAt(0).toUpperCase() + tab.slice(1)}
               </Text>
             </TouchableOpacity>
          ))}
        </View>


        {/* 🟣 AFFIRMATION VIEW */}
        {currentView === "affirmation" && (
          <Animated.View entering={FadeInDown.duration(500)}>
            
            {/* Categories */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {CATEGORIES.map((cat, index) => (
                <TouchableOpacity 
                  key={index} 
                  onPress={() => setCategory(cat)}
                  style={[
                    styles.catPill, 
                    { backgroundColor: currentCategory === cat ? colors.primary : colors.card, borderColor: colors.border }
                  ]}
                >
                  <Text style={{ color: currentCategory === cat ? '#fff' : colors.text, fontWeight: '600', fontSize: 12 }}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Main Quote Card */}
            <View style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.primary }]}>
              <MaterialCommunityIcons name="format-quote-open" size={40} color={colors.primary} style={{ opacity: 0.3 }} />
              <Text style={[styles.affirmationText, { color: colors.text }]}>
                {todayAffirmation}
              </Text>
              
              <View style={styles.cardFooter}>
                <TouchableOpacity onPress={() => shareAffirmation(todayAffirmation)} style={styles.actionButton}>
                  <Ionicons name="share-social-outline" size={24} color={colors.text} style={{ opacity: 0.6 }}/>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => toggleFavoriteAffirmation(todayAffirmation)} style={styles.actionButton}>
                  <Ionicons 
                    name={savedAffirmations.includes(todayAffirmation) ? "heart" : "heart-outline"} 
                    size={24} 
                    color={savedAffirmations.includes(todayAffirmation) ? "#ef4444" : colors.text} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Daily Insight */}
            <View style={[styles.infoSection, { backgroundColor: isDarkTheme ? '#1a1a1a' : '#F0F9FF' }]}>
              <View style={styles.infoHeader}>
                <Ionicons name="sparkles" size={18} color="#F59E0B" />
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Daily Insight</Text>
              </View>
              <Text style={[styles.infoBody, { color: colors.text }]}>{dailyInsight}</Text>
            </View>
          </Animated.View>
        )}


        {/* 🟡 MOOD VIEW */}
        {currentView === "mood" && (
          <Animated.View entering={FadeInDown.duration(500)}>
            
            <LinearGradient
              colors={isDarkTheme ? ['#312E81', '#1E1B4B'] : ['#C084FC', '#818CF8']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.moodHeader}
            >
              <Text style={styles.moodHeaderTitle}>How are you feeling?</Text>
              <Text style={styles.moodHeaderSub}>Check in with yourself.</Text>
            </LinearGradient>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={[styles.statItem, { backgroundColor: colors.card }]}>
                <Text style={[styles.statNumber, { color: '#F59E0B' }]}>{streak} 🔥</Text>
                <Text style={[styles.statLabel, { color: colors.text }]}>Day Streak</Text>
              </View>
              <View style={[styles.statItem, { backgroundColor: colors.card }]}>
                <Text style={[styles.statNumber, { color: colors.primary }]}>{savedAffirmations.length}</Text>
                <Text style={[styles.statLabel, { color: colors.text }]}>Saved</Text>
              </View>
            </View>

            {/* The Mood Grid */}
            <View style={styles.moodGrid}>
              {MOODS.map((mood, index) => {
                const isSelected = todayData?.moodId === mood.id;
                return (
                  <Animated.View 
                    key={mood.id} 
                    entering={ZoomIn.delay(index * 50).duration(300)}
                    style={{ width: '47%', marginBottom: 12 }}
                  >
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleMoodSelect(mood.id)}
                      style={[
                        styles.moodCard,
                        { backgroundColor: colors.card },
                        isSelected && { borderColor: colors.primary, borderWidth: 2, backgroundColor: isDarkTheme ? '#111' : '#F0F9FF' }
                      ]}
                    >
                      <Text style={{ fontSize: 32, marginBottom: 8 }}>{mood.emoji}</Text>
                      <Text style={[styles.moodLabel, { color: colors.text }]}>{mood.label}</Text>
                      {isSelected && (
                        <View style={[styles.checkCircle, { backgroundColor: colors.primary }]}>
                          <Ionicons name="checkmark" size={12} color="#fff" />
                        </View>
                      )}
                    </TouchableOpacity>
                  </Animated.View>
                );
              })}
            </View>

            {/* Note Input */}
            {todayData && (
               <Animated.View entering={FadeInDown} style={[styles.noteContainer, { backgroundColor: colors.card }]}>
                  <Text style={[styles.noteLabel, { color: colors.text }]}>Why do you feel this way?</Text>
                  <TextInput 
                    placeholder="Add a note..."
                    placeholderTextColor="#999"
                    style={[styles.noteInput, { color: colors.text, backgroundColor: isDarkTheme ? '#333' : '#f5f5f5' }]}
                    value={noteText}
                    onChangeText={(t) => {
                        setNoteText(t);
                        // Optional: Debounce save here
                    }}
                    onEndEditing={() => saveMood(todayData.moodId, noteText)}
                  />
               </Animated.View>
            )}
          </Animated.View>
        )}

        {/* 🔴 GOALS VIEW */}
        {currentView === "goals" && (
           <Animated.View entering={FadeInDown.duration(500)}>
              <View style={styles.goalHeader}>
                 <Text style={[styles.sectionHeading, { color: colors.text }]}>Your Goals</Text>
                 <TouchableOpacity onPress={() => setShowGoalInput(!showGoalInput)}>
                    <Ionicons name={showGoalInput ? "close-circle" : "add-circle"} size={32} color={colors.primary} />
                 </TouchableOpacity>
              </View>

              {/* Add Goal Input */}
              {showGoalInput && (
                  <View style={[styles.addGoalContainer, { backgroundColor: colors.card }]}>
                      <TextInput 
                          style={[styles.goalInput, { color: colors.text, borderColor: colors.border }]}
                          placeholder="E.g., Drink 2L of water..."
                          placeholderTextColor="#999"
                          value={newGoalText}
                          onChangeText={setNewGoalText}
                      />
                      <TouchableOpacity 
                        style={[styles.addBtn, { backgroundColor: colors.primary }]}
                        onPress={() => {
                            if(newGoalText.trim()) {
                                addGoal(newGoalText, 'daily');
                                setNewGoalText('');
                                setShowGoalInput(false);
                            }
                        }}
                      >
                          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add</Text>
                      </TouchableOpacity>
                  </View>
              )}

              {/* Goal List */}
              {goals.length === 0 ? (
                  <View style={{ alignItems: 'center', marginTop: 40, opacity: 0.5 }}>
                      <Ionicons name="flag-outline" size={50} color={colors.text} />
                      <Text style={{ color: colors.text, marginTop: 10 }}>No goals set yet.</Text>
                  </View>
              ) : (
                  goals.map((goal) => (
                      <TouchableOpacity 
                        key={goal.id} 
                        onPress={() => toggleGoal(goal.id)}
                        onLongPress={() => deleteGoal(goal.id)}
                        style={[styles.goalItem, { backgroundColor: colors.card, borderColor: colors.border }]}
                      >
                          <View style={[styles.checkbox, { borderColor: colors.primary, backgroundColor: goal.completed ? colors.primary : 'transparent' }]}>
                             {goal.completed && <Ionicons name="checkmark" size={14} color="#fff" />}
                          </View>
                          <Text style={[styles.goalText, { color: colors.text, textDecorationLine: goal.completed ? 'line-through' : 'none', opacity: goal.completed ? 0.5 : 1 }]}>
                              {goal.text}
                          </Text>
                      </TouchableOpacity>
                  ))
              )}
           </Animated.View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContainer: { padding: 24, paddingBottom: 100 },
  
  /* HEADER */
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  greetingText: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  dateSubtext: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase', marginTop: 4 },
  profileButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  themeBtn: { padding: 8 },

  /* TABS */
  tabContainer: { flexDirection: 'row', padding: 4, borderRadius: 16, marginBottom: 20 },
  tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  tabText: { fontSize: 14 },

  /* CATEGORIES */
  catPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, borderWidth: 1 },

  /* CARDS */
  card: { borderRadius: 32, padding: 32, marginBottom: 20, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 8 },
  affirmationText: { fontSize: 24, fontWeight: '700', textAlign: 'center', lineHeight: 36, marginVertical: 16, fontStyle: 'italic' },
  cardFooter: { flexDirection: 'row', justifyContent: 'center', gap: 24, marginTop: 10 },
  actionButton: { padding: 8 },

  /* INFO SECTION */
  infoSection: { padding: 20, borderRadius: 20, marginBottom: 20 },
  infoHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  infoBody: { fontSize: 14, lineHeight: 22, opacity: 0.8 },

  /* MOOD & STATS */
  moodHeader: { padding: 24, borderRadius: 24, marginBottom: 20 },
  moodHeaderTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  moodHeaderSub: { fontSize: 14, color: 'rgba(255,255,255,0.9)' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statItem: { flex: 1, padding: 16, borderRadius: 16, alignItems: 'center' },
  statNumber: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 12, opacity: 0.6 },
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  moodCard: { height: 130, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent', elevation: 2 },
  moodLabel: { fontSize: 14, fontWeight: '500' },
  checkCircle: { position: 'absolute', top: 10, right: 10, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  
  /* NOTE INPUT */
  noteContainer: { marginTop: 20, padding: 16, borderRadius: 20 },
  noteLabel: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  noteInput: { padding: 12, borderRadius: 12, fontSize: 15 },

  /* GOALS */
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionHeading: { fontSize: 22, fontWeight: '700' },
  addGoalContainer: { flexDirection: 'row', padding: 10, borderRadius: 16, marginBottom: 16, gap: 10 },
  goalInput: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12 },
  addBtn: { paddingHorizontal: 16, justifyContent: 'center', borderRadius: 10 },
  goalItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 1 },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  goalText: { fontSize: 16, fontWeight: '500' },
});