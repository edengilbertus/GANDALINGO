import { LessonIcons, LessonIconType } from '@/components/lesson-icons';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS } from '@/constants/luganda-data';
import { Link, router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredLessons = LESSONS.filter(lesson =>
    lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Search',
          headerStyle: { backgroundColor: '#E8DFD4' },
          headerTintColor: '#2B2B2B',
          headerShadowVisible: false,
          headerShown: false,
        }}
      />
      <View style={styles.container}>
        {/* Header with Search */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={24} color="#2B2B2B" />
          </Pressable>
          <View style={styles.searchContainer}>
            <IconSymbol name="magnifyingglass" size={18} color="#8B7D6B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search lessons..."
              placeholderTextColor="#8B7D6B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <IconSymbol name="xmark.circle.fill" size={18} color="#8B7D6B" />
              </Pressable>
            )}
          </View>
        </View>

        <ScrollView style={styles.content}>
          {searchQuery.length === 0 ? (
            // Empty State
            <View style={styles.emptyState}>
              <IconSymbol name="magnifyingglass" size={64} color="#D4C4B0" />
              <Text style={styles.emptyTitle}>Search Lessons</Text>
              <Text style={styles.emptyText}>
                Find lessons by name or category
              </Text>
            </View>
          ) : filteredLessons.length === 0 ? (
            // No Results
            <View style={styles.emptyState}>
              <IconSymbol name="questionmark.circle" size={64} color="#D4C4B0" />
              <Text style={styles.emptyTitle}>No Results</Text>
              <Text style={styles.emptyText}>
                Try searching for something else
              </Text>
            </View>
          ) : (
            // Results List
            <View style={styles.resultsList}>
              <Text style={styles.resultsCount}>
                {filteredLessons.length} {filteredLessons.length === 1 ? 'result' : 'results'}
              </Text>
              {filteredLessons.map((lesson, index) => {
                const IconComponent = LessonIcons[lesson.icon as LessonIconType];
                return (
                  <View key={lesson.id}>
                    <Link href={`/lesson/${lesson.id}`} asChild>
                      <Pressable style={styles.resultRow}>
                        <View style={styles.resultLeft}>
                          <View style={styles.iconContainer}>
                            {IconComponent && <IconComponent size={24} color="#2B2B2B" />}
                        </View>
                        <View style={styles.resultInfo}>
                          <Text style={styles.resultTitle}>{lesson.title}</Text>
                          <Text style={styles.resultCategory}>{lesson.category}</Text>
                        </View>
                      </View>
                      <View style={styles.levelBadge}>
                        <Text style={styles.levelBadgeText}>
                          {lesson.level.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    </Pressable>
                  </Link>
                  {index < filteredLessons.length - 1 && <View style={styles.divider} />}
                </View>
              );})}
            </View>
          )}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8DFD4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5EFE7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#2B2B2B',
    padding: 0,
  },
  content: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2B2B2B',
    marginTop: 24,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B5D4F',
    textAlign: 'center',
    lineHeight: 24,
  },
  resultsList: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  resultsCount: {
    fontSize: 13,
    color: '#6B5D4F',
    marginBottom: 16,
    fontWeight: '600',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  resultLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#F5EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  resultInfo: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  resultCategory: {
    fontSize: 13,
    color: '#6B5D4F',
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
    marginLeft: 64,
  },
});
