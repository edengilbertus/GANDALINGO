import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS } from '@/constants/luganda-data';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = LESSONS.find(l => l.id === id);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Lesson not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: lesson.title,
          headerStyle: { backgroundColor: '#E8DFD4' },
          headerTintColor: '#2B2B2B',
          headerShadowVisible: false,
        }}
      />
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {/* Lesson Header */}
          <View style={styles.header}>
            <Text style={styles.category}>{lesson.category.toUpperCase()}</Text>
            <Text style={styles.title}>{lesson.title}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{lesson.level.toUpperCase()}</Text>
            </View>
          </View>

          {/* Vocabulary Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>VOCABULARY</Text>
            <View style={styles.divider} />
            
            {lesson.vocabulary.map((item, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.lugandaText}>{item.luganda}</Text>
                  <IconSymbol name="speaker.wave.2.fill" size={20} color="#6B5D4F" />
                </View>
                <Text style={styles.englishText}>{item.english}</Text>
                <Text style={styles.pronunciationText}>{item.pronunciation}</Text>
              </View>
            ))}
          </View>

          {/* Phrases Section */}
          {lesson.phrases && lesson.phrases.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>PHRASES</Text>
              <View style={styles.divider} />
              
              {lesson.phrases.map((phrase, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.lugandaText}>{phrase.luganda}</Text>
                    <IconSymbol name="speaker.wave.2.fill" size={20} color="#6B5D4F" />
                  </View>
                  <Text style={styles.englishText}>{phrase.english}</Text>
                  <Text style={styles.pronunciationText}>{phrase.pronunciation}</Text>
                  {phrase.context && (
                    <Text style={styles.contextText}>💡 {phrase.context}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* Practice Button */}
          <Pressable 
            style={styles.practiceButton}
            onPress={() => router.push(`/quiz/${id}`)}
          >
            <Text style={styles.practiceButtonText}>PRACTICE THIS LESSON</Text>
            <IconSymbol name="arrow.right" size={20} color="#E8DFD4" />
          </Pressable>
        </View>

        <View style={styles.footer} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8DFD4',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  header: {
    marginBottom: 32,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B5D4F',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 12,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#D4C4B0',
    borderRadius: 16,
  },
  levelText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2B2B2B',
    letterSpacing: 1,
  },
  section: {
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
  card: {
    backgroundColor: '#F5EFE7',
    padding: 20,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lugandaText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2B2B2B',
  },
  englishText: {
    fontSize: 16,
    color: '#5A4D3F',
    marginBottom: 6,
  },
  pronunciationText: {
    fontSize: 13,
    color: '#8B7D6B',
    fontStyle: 'italic',
  },
  contextText: {
    fontSize: 13,
    color: '#6B5D4F',
    marginTop: 8,
    lineHeight: 18,
  },
  practiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2B2B2B',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
    marginTop: 16,
  },
  practiceButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E8DFD4',
    letterSpacing: 1,
  },
  errorText: {
    fontSize: 18,
    color: '#2B2B2B',
    textAlign: 'center',
    padding: 24,
  },
  footer: {
    height: 40,
  },
});
