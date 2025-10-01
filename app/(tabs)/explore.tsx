import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS } from '@/constants/luganda-data';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProgressScreen() {
  // Mock progress data - in a real app this would come from storage/database
  const completedLessons = 2;
  const totalLessons = LESSONS.length;
  const currentStreak = 5;
  const totalPoints = 850;
  const level = 3;

  const achievements = [
    { id: 1, name: 'First Steps', icon: 'star.fill', unlocked: true, description: 'Complete your first lesson' },
    { id: 2, name: 'Word Master', icon: 'book.fill', unlocked: true, description: 'Learn 50 words' },
    { id: 3, name: 'Streak Keeper', icon: 'flame.fill', unlocked: true, description: '5 day streak' },
    { id: 4, name: 'Perfect Score', icon: 'checkmark.seal.fill', unlocked: false, description: 'Get 100% on a quiz' },
    { id: 5, name: 'Dedicated', icon: 'calendar', unlocked: false, description: '30 day streak' },
    { id: 6, name: 'Polyglot', icon: 'globe', unlocked: false, description: 'Complete all lessons' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.verticalTitle}>*STATS*</Text>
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
          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <IconSymbol name="checkmark.circle.fill" size={24} color="#4A7C59" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Completed "Greetings" lesson</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <IconSymbol name="star.fill" size={24} color="#F4C430" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Earned 150 points</Text>
              <Text style={styles.activityTime}>Yesterday</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <IconSymbol name="flame.fill" size={24} color="#E85D2D" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>5 day streak achieved!</Text>
              <Text style={styles.activityTime}>Yesterday</Text>
            </View>
          </View>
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
  footer: {
    height: 40,
  },
});
