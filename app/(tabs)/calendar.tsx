import { useAppContext } from '@/provider/AppProvider';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import MOODS from '../datas/mood';

const { width } = Dimensions.get('window');

export default function HistoryScreen() {
  const { colors, dark } = useTheme();
  const isDarkTheme = dark;
  const { moodHistory, getTodayDate, streak } = useAppContext();
  
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'all'>('month');

  const getFilteredHistory = () => {
    const today = new Date();
    const entries = Object.entries(moodHistory).sort((a, b) => b[0].localeCompare(a[0]));
    
    if (selectedPeriod === 'all') return entries;
    
    const daysBack = selectedPeriod === 'week' ? 7 : 30;
    const cutoffDate = new Date(today);
    cutoffDate.setDate(cutoffDate.getDate() - daysBack);
    const cutoffStr = cutoffDate.toISOString().split('T')[0];
    
    return entries.filter(([date]) => date >= cutoffStr);
  };

  const getMoodStats = () => {
    const filteredEntries = getFilteredHistory();
    const counts: { [moodId: string]: number } = {};
    
    filteredEntries.forEach(([_, entry]) => {
      const moodId = entry.moodId;
      counts[moodId] = (counts[moodId] || 0) + 1;
    });
    
    return counts;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = getTodayDate();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (dateStr === today) return 'Today';
    if (dateStr === yesterdayStr) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const filteredHistory = getFilteredHistory();
  const moodStats = getMoodStats();
  const totalEntries = filteredHistory.length;
  const mostFrequentMood = Object.entries(moodStats).sort((a, b) => b[1] - a[1])[0];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Your Journey</Text>
            <Text style={[styles.headerSubtitle, { color: colors.primary }]}>
              Track your emotional wellness
            </Text>
          </View>
          <View style={[styles.streakBadge, { backgroundColor: colors.card }]}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={[styles.streakNumber, { color: colors.primary }]}>{streak}</Text>
          </View>
        </Animated.View>

        {/* Period Filter */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(600)}
          style={[styles.filterContainer, { backgroundColor: isDarkTheme ? '#1a1a1a' : '#f5f5f5' }]}
        >
          {(['week', 'month', 'all'] as const).map((period) => (
            <TouchableOpacity
              key={period}
              onPress={() => setSelectedPeriod(period)}
              style={[
                styles.filterButton,
                selectedPeriod === period && { backgroundColor: colors.primary }
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: selectedPeriod === period ? '#fff' : colors.text }
                ]}
              >
                {period === 'week' ? 'Week' : period === 'month' ? 'Month' : 'All Time'}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Stats Overview */}
        <Animated.View entering={FadeInDown.delay(300).duration(600)}>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
              <Ionicons name="calendar" size={24} color={colors.primary} />
              <Text style={[styles.statNumber, { color: colors.text }]}>{totalEntries}</Text>
              <Text style={[styles.statLabel, { color: colors.text }]}>Entries</Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
              <MaterialCommunityIcons name="emoticon-happy-outline" size={24} color={colors.primary} />
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {mostFrequentMood ? mostFrequentMood[1] : 0}
              </Text>
              <Text style={[styles.statLabel, { color: colors.text }]}>Most Common</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
              <Ionicons name="trending-up" size={24} color={colors.primary} />
              <Text style={[styles.statNumber, { color: colors.text }]}>{streak}</Text>
              <Text style={[styles.statLabel, { color: colors.text }]}>Day Streak</Text>
            </View>
          </View>
        </Animated.View>

        {/* Mood Distribution */}
        {totalEntries > 0 && (
          <Animated.View 
            entering={FadeInDown.delay(400).duration(600)}
            style={[styles.distributionCard, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Mood Distribution</Text>
            <View style={styles.moodBars}>
              {MOODS.map((mood) => {
                const count = moodStats[mood.id] || 0;
                const percentage = totalEntries > 0 ? (count / totalEntries) * 100 : 0;
                
                return (
                  <View key={mood.id} style={styles.moodBarRow}>
                    <View style={styles.moodBarLabel}>
                      <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                      <Text style={[styles.moodName, { color: colors.text }]}>{mood.label}</Text>
                    </View>
                    <View style={styles.moodBarContainer}>
                      <View 
                        style={[
                          styles.moodBar, 
                          { 
                            width: `${percentage}%`,
                            backgroundColor: colors.primary 
                          }
                        ]} 
                      />
                    </View>
                    <Text style={[styles.moodCount, { color: colors.text }]}>{count}</Text>
                  </View>
                );
              })}
            </View>
          </Animated.View>
        )}

        {/* Timeline */}
        <Animated.View entering={FadeInDown.delay(500).duration(600)}>
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 16 }]}>
            Timeline
          </Text>
          
          {filteredHistory.length === 0 ? (
            <View style={[styles.emptyState, { backgroundColor: colors.card }]}>
              <Ionicons name="calendar-outline" size={48} color={colors.text} style={{ opacity: 0.3 }} />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                No entries for this period
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.text }]}>
                Start tracking your mood to see your journey
              </Text>
            </View>
          ) : (
            filteredHistory.map(([date, entry], index) => {
              const moodData = MOODS.find(m => m.id === entry.moodId);
              if (!moodData) return null;
              
              return (
                <Animated.View
                  key={date}
                  entering={FadeInUp.delay(600 + index * 50).duration(400)}
                  style={[styles.timelineItem, { backgroundColor: colors.card }]}
                >
                  <View style={styles.timelineLeft}>
                    <View style={[styles.moodCircle, { borderColor: colors.primary }]}>
                      <Text style={styles.timelineMoodEmoji}>{moodData.emoji}</Text>
                    </View>
                    {index !== filteredHistory.length - 1 && (
                      <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />
                    )}
                  </View>
                  
                  <View style={styles.timelineContent}>
                    <View style={styles.timelineHeader}>
                      <Text style={[styles.timelineDate, { color: colors.text }]}>
                        {formatDate(date)}
                      </Text>
                      <Text style={[styles.timelineMood, { color: colors.primary }]}>
                        {moodData.label}
                      </Text>
                    </View>
                    
                    {entry.note && (
                      <Text style={[styles.timelineNote, { color: colors.text }]}>
                        {entry.note}
                      </Text>
                    )}
                  </View>
                </Animated.View>
              );
            })
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    gap: 8,
  },
  streakEmoji: {
    fontSize: 24,
  },
  streakNumber: {
    fontSize: 20,
    fontWeight: '800',
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 16,
    marginBottom: 24,
    gap: 4,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  distributionCard: {
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  moodBars: {
    gap: 16,
  },
  moodBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  moodBarLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
    gap: 8,
  },
  moodEmoji: {
    fontSize: 20,
  },
  moodName: {
    fontSize: 14,
    fontWeight: '500',
  },
  moodBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  moodBar: {
    height: '100%',
    borderRadius: 4,
  },
  moodCount: {
    fontSize: 14,
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
  },
  emptyState: {
    padding: 48,
    borderRadius: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 8,
    textAlign: 'center',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 20,
    padding: 16,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
  },
  moodCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineMoodEmoji: {
    fontSize: 28,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 8,
  },
  timelineContent: {
    flex: 1,
    justifyContent: 'center',
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineDate: {
    fontSize: 16,
    fontWeight: '700',
  },
  timelineMood: {
    fontSize: 14,
    fontWeight: '600',
  },
  timelineNote: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
});