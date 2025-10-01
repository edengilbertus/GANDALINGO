import { LessonIcons, LessonIconType } from '@/components/lesson-icons';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS } from '@/constants/luganda-data';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color="#2B2B2B" />
        </Pressable>
        <View style={styles.headerRight}>
          <Link href="/search" asChild>
            <Pressable style={styles.iconButton}>
              <IconSymbol name="magnifyingglass" size={22} color="#2B2B2B" />
            </Pressable>
          </Link>
        </View>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Lessons</Text>
        <Text style={styles.verticalTitle}>*SOCIETY*</Text>
      </View>

      <View style={styles.titleDivider} />

      {/* Lessons List */}
      <View style={styles.lessonsList}>
        {LESSONS.map((lesson, index) => {
          const IconComponent = LessonIcons[lesson.icon as LessonIconType];
          return (
            <View key={lesson.id}>
              <Link href={`/lesson/${lesson.id}`} asChild>
                <Pressable style={styles.lessonRow}>
                  <View style={styles.lessonLeft}>
                    <View style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
                      {IconComponent && <IconComponent size={40} color="#2B2B2B" />}
                    </View>
                    <View style={styles.lessonInfo}>
                      <Text style={styles.lessonTitle}>{lesson.title}</Text>
                      <Text style={styles.lessonCategory}>{lesson.category}</Text>
                    </View>
                  </View>
                  <View style={styles.lessonRight}>
                    <View style={styles.levelBadge}>
                      <Text style={styles.levelBadgeText}>{lesson.level.charAt(0).toUpperCase()}</Text>
                    </View>
                    <IconSymbol name="chevron.right" size={18} color="#8B7D6B" />
                  </View>
                </Pressable>
              </Link>
              {index < LESSONS.length - 1 && <View style={styles.divider} />}
            </View>
          );
        })}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    padding: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: 12,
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
    writingDirection: 'ltr',
  },
  titleDivider: {
    height: 1,
    backgroundColor: '#2B2B2B',
    marginHorizontal: 20,
    marginBottom: 8,
  },
  lessonsList: {
    paddingHorizontal: 20,
  },
  lessonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  lessonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  // iconContainer removed - replaced by inline wrapper for SVG scaling
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  lessonCategory: {
    fontSize: 13,
    color: '#6B5D4F',
  },
  lessonRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  levelBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D4C4B0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  divider: {
    height: 1,
    backgroundColor: '#D4C4B0',
    marginLeft: 72,
  },
  footer: {
    height: 40,
  },
});
