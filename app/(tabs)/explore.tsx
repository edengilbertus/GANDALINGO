import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS } from '@/constants/luganda-data';
import { formatTimeAgo, getUserName, getUserProgress, logoutUser, UserProgress } from '@/utils/progress-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Helper function to get icon config for activity type
function getActivityIcon(type: string): { icon: string; color: string } {
  switch (type) {
    case 'lesson_completed':
      return { icon: 'checkmark.circle.fill', color: '#4A7C59' };
    case 'points_earned':
      return { icon: 'star.fill', color: '#F4C430' };
    case 'streak_achieved':
      return { icon: 'flame.fill', color: '#E85D2D' };
    case 'achievement_unlocked':
      return { icon: 'trophy.fill', color: '#C17B5C' };
    default:
      return { icon: 'circle.fill', color: '#8B7D6B' };
  }
}

export default function ProgressScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [loading, setLoading] = useState(true);

  // Load progress data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadProgressData();
    }, [])
  );

  const loadProgressData = async () => {
    try {
      const [progressData, name] = await Promise.all([
        getUserProgress(),
        getUserName(),
      ]);
      setProgress(progressData);
      setUserName(name);
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout? All your progress will be lost and cannot be recovered.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logoutUser();
              router.replace('/onboarding');
            } catch (error) {
              console.error('Error logging out:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  if (loading || !progress) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.loadingText}>Loading your progress...</Text>
      </View>
    );
  }

  const completedLessons = progress.completedLessons.length;
  const totalLessons = LESSONS.length;
  const currentStreak = progress.currentStreak;
  const totalPoints = progress.totalPoints;
  const level = progress.level;

  const achievements = [
    { id: 'first_steps', name: 'First Steps', icon: 'star.fill', unlocked: progress.achievements.includes('first_steps'), description: 'Complete your first lesson' },
    { id: 'word_master', name: 'Word Master', icon: 'book.fill', unlocked: progress.achievements.includes('word_master'), description: 'Learn 50 words' },
    { id: 'streak_5', name: 'Streak Keeper', icon: 'flame.fill', unlocked: progress.achievements.includes('streak_5'), description: '5 day streak' },
    { id: 'perfect_score', name: 'Perfect Score', icon: 'checkmark.seal.fill', unlocked: progress.achievements.includes('perfect_score'), description: 'Get 100% on a quiz' },
    { id: 'streak_30', name: 'Dedicated', icon: 'calendar', unlocked: progress.achievements.includes('streak_30'), description: '30 day streak' },
    { id: 'polyglot', name: 'Polyglot', icon: 'globe', unlocked: progress.achievements.includes('polyglot'), description: 'Complete all lessons' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View>
            <Text style={styles.title}>Progress</Text>
            {userName && <Text style={styles.userName}>Welcome back, {userName}!</Text>}
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <IconSymbol name="rectangle.portrait.and.arrow.right" size={20} color="#E85D2D" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.titleDivider} />

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <IconSymbol name="flame.fill" size={32} color="#E85D2D" />
          <Text style={styles.statValue}>{currentStreak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>

        <View style={styles.statCard}>
          <IconSymbol name="star.fill" size={32} color="#F4C430" />
          <Text style={styles.statValue}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>

        <View style={styles.statCard}>
          <IconSymbol name="chart.bar.fill" size={32} color="#4A7C59" />
          <Text style={styles.statValue}>Level {level}</Text>
          <Text style={styles.statLabel}>Current Level</Text>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>LEARNING PROGRESS</Text>
        <View style={styles.divider} />
        
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Lessons Completed</Text>
            <Text style={styles.progressValue}>{completedLessons}/{totalLessons}</Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(completedLessons / totalLessons) * 100}%` }
              ]} 
            />
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Next Level</Text>
            <Text style={styles.progressValue}>{totalPoints}/1000</Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(totalPoints / 1000) * 100}%` }
              ]} 
            />
          </View>
        </View>
      </View>

      {/* Achievements Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACHIEVEMENTS</Text>
        <View style={styles.divider} />
        
        <View style={styles.achievementsGrid}>
          {achievements.map(achievement => (
            <View 
              key={achievement.id} 
              style={[
                styles.achievementCard,
                !achievement.unlocked && styles.achievementLocked
              ]}
            >
              <IconSymbol 
                name={achievement.icon as any} 
                size={40} 
                color={achievement.unlocked ? '#6B5D4F' : '#C4B5A0'} 
              />
              <Text style={[
                styles.achievementName,
                !achievement.unlocked && styles.achievementNameLocked
              ]}>
                {achievement.name}
              </Text>
              <Text style={styles.achievementDescription}>
                {achievement.description}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>RECENT ACTIVITY</Text>
        <View style={styles.divider} />
        
        <View style={styles.activityList}>
          {progress.activityHistory.length > 0 ? (
            progress.activityHistory.slice(0, 10).map((activity) => {
              const iconConfig = getActivityIcon(activity.type);
              return (
                <View key={activity.id} style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <IconSymbol name={iconConfig.icon as any} size={24} color={iconConfig.color} />
                  </View>
                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityTime}>{formatTimeAgo(activity.timestamp)}</Text>
                  </View>
                </View>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <IconSymbol name="clock" size={48} color="#C4B5A0" />
              <Text style={styles.emptyStateText}>No activity yet</Text>
              <Text style={styles.emptyStateSubtext}>Complete lessons to see your progress here!</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8DFD4',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontWeight: '400',
    color: '#2B2B2B',
    letterSpacing: 0,
  },
  verticalTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2B2B2B',
    letterSpacing: 1.5,
  },
  titleDivider: {
    height: 1,
    backgroundColor: '#2B2B2B',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F5EFE7',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2B2B2B',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B5D4F',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B2B2B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#C4B5A0',
    marginBottom: 16,
  },
  progressCard: {
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#6B5D4F',
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 14,
    color: '#2B2B2B',
    fontWeight: '700',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E8DFD4',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4A7C59',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    width: '48%',
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B2B2B',
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  achievementNameLocked: {
    color: '#8B7D6B',
  },
  achievementDescription: {
    fontSize: 11,
    color: '#6B5D4F',
    textAlign: 'center',
    lineHeight: 16,
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  activityIcon: {
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B5D4F',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B5D4F',
    fontWeight: '600',
  },
  userName: {
    fontSize: 14,
    color: '#6B5D4F',
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F5EFE7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E85D2D',
  },
  logoutText: {
    fontSize: 12,
    color: '#E85D2D',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B5D4F',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#8B7D6B',
    marginTop: 4,
    textAlign: 'center',
  },
  footer: {
    height: 40,
  },
});
