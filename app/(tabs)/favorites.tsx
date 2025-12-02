import { useAppContext } from '@/provider/AppProvider';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function FavoritesScreen() {
  const { colors, dark } = useTheme();
  const isDarkTheme = dark;
  const { savedAffirmations, toggleFavoriteAffirmation, shareAffirmation } = useAppContext();
  
  const [selectedAffirmation, setSelectedAffirmation] = useState<string | null>(null);

  const handleRemove = (affirmation: string) => {
    Alert.alert(
      'Remove Affirmation',
      'Are you sure you want to remove this from your saved affirmations?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => toggleFavoriteAffirmation(affirmation)
        }
      ]
    );
  };

  const getRandomGradient = (index: number) => {
    const gradients = [
      ['#667eea', '#764ba2'],
      ['#f093fb', '#f5576c'],
      ['#4facfe', '#00f2fe'],
      ['#43e97b', '#38f9d7'],
      ['#fa709a', '#fee140'],
      ['#30cfd0', '#330867'],
      ['#a8edea', '#fed6e3'],
      ['#ff9a9e', '#fecfef'],
    ];
    return gradients[index % gradients.length];
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Saved Affirmations</Text>
            <Text style={[styles.headerSubtitle, { color: colors.primary }]}>
              {savedAffirmations.length} {savedAffirmations.length === 1 ? 'affirmation' : 'affirmations'} saved
            </Text>
          </View>
          <View style={[styles.heartBadge, { backgroundColor: colors.card }]}>
            <Ionicons name="heart" size={24} color="#ef4444" />
          </View>
        </Animated.View>

        {/* Empty State */}
        {savedAffirmations.length === 0 ? (
          <Animated.View 
            entering={FadeInDown.delay(200).duration(600)}
            style={[styles.emptyState, { backgroundColor: colors.card }]}
          >
            <Ionicons name="heart-outline" size={64} color={colors.text} style={{ opacity: 0.3 }} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No saved affirmations yet
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.text }]}>
              Start saving your favorite affirmations by tapping the heart icon
            </Text>
          </Animated.View>
        ) : (
          <View style={styles.grid}>
            {savedAffirmations.map((affirmation, index) => {
              const gradientColors = getRandomGradient(index);
              
              return (
                <Animated.View
                  key={index}
                  entering={ZoomIn.delay(200 + index * 50).duration(400)}
                  style={styles.cardWrapper}
                >
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => setSelectedAffirmation(
                      selectedAffirmation === affirmation ? null : affirmation
                    )}
                    style={[
                      styles.affirmationCard,
                      { backgroundColor: colors.card }
                    ]}
                  >
                    {/* Gradient Background */}
                    <View 
                      style={[
                        styles.gradientOverlay,
                        { 
                          backgroundColor: gradientColors[0],
                          opacity: isDarkTheme ? 0.2 : 0.1 
                        }
                      ]} 
                    />
                    
                    {/* Quote Icon */}
                    <MaterialCommunityIcons 
                      name="format-quote-open" 
                      size={32} 
                      color={gradientColors[1]} 
                      style={styles.quoteIcon}
                    />

                    {/* Affirmation Text */}
                    <Text 
                      style={[styles.affirmationText, { color: colors.text }]}
                      numberOfLines={selectedAffirmation === affirmation ? undefined : 6}
                    >
                      {affirmation}
                    </Text>

                    {/* Action Buttons */}
                    {selectedAffirmation === affirmation && (
                      <Animated.View 
                        entering={FadeInDown.duration(300)}
                        style={styles.actionButtons}
                      >
                        <TouchableOpacity
                          onPress={() => shareAffirmation(affirmation)}
                          style={[styles.actionBtn, { backgroundColor: isDarkTheme ? '#333' : '#f5f5f5' }]}
                        >
                          <Ionicons name="share-social-outline" size={20} color={colors.primary} />
                          <Text style={[styles.actionBtnText, { color: colors.text }]}>Share</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => handleRemove(affirmation)}
                          style={[styles.actionBtn, { backgroundColor: isDarkTheme ? '#333' : '#f5f5f5' }]}
                        >
                          <Ionicons name="trash-outline" size={20} color="#ef4444" />
                          <Text style={[styles.actionBtnText, { color: '#ef4444' }]}>Remove</Text>
                        </TouchableOpacity>
                      </Animated.View>
                    )}

                    {/* Heart Badge */}
                    <View style={[styles.heartBadgeSmall, { backgroundColor: gradientColors[0] }]}>
                      <Ionicons name="heart" size={14} color="#fff" />
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        )}

        {/* Info Card */}
        {savedAffirmations.length > 0 && (
          <Animated.View 
            entering={FadeInDown.delay(400).duration(600)}
            style={[styles.infoCard, { backgroundColor: isDarkTheme ? '#1a1a1a' : '#F0F9FF' }]}
          >
            <Ionicons name="bulb" size={20} color="#F59E0B" />
            <Text style={[styles.infoText, { color: colors.text }]}>
              Tap any affirmation to expand and see options. Long press on the main screen to save more!
            </Text>
          </Animated.View>
        )}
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
  heartBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    padding: 48,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  grid: {
    gap: 16,
  },
  cardWrapper: {
    width: '100%',
  },
  affirmationCard: {
    borderRadius: 24,
    padding: 24,
    minHeight: 180,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
  },
  quoteIcon: {
    opacity: 0.3,
    marginBottom: 12,
  },
  affirmationText: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 28,
    zIndex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    zIndex: 1,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  heartBadgeSmall: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.8,
  },
});