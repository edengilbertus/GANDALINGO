import { IconSymbol } from '@/components/ui/icon-symbol';
import { CATEGORIES } from '@/constants/luganda-data';
import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CategoriesScreen() {
  const categoryDetails = [
    { ...CATEGORIES[0], description: 'Essential words and phrases', color: '#4A7C59' },
    { ...CATEGORIES[1], description: 'Family and relationships', color: '#E85D2D' },
    { ...CATEGORIES[2], description: 'Everyday conversations', color: '#6B5D4F' },
    { ...CATEGORIES[3], description: 'Language structure', color: '#8B7D6B' },
    { ...CATEGORIES[4], description: 'Traditions and customs', color: '#C4554F' },
  ];

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Categories',
          headerStyle: { backgroundColor: '#E8DFD4' },
          headerTintColor: '#2B2B2B',
          headerShadowVisible: false,
        }}
      />
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={24} color="#2B2B2B" />
          </Pressable>
          <View style={styles.headerRight}>
            <Pressable style={styles.iconButton}>
              <IconSymbol name="magnifyingglass" size={22} color="#2B2B2B" />
            </Pressable>
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Categories</Text>
          <Text style={styles.verticalTitle}>*TOPICS*</Text>
        </View>

        <View style={styles.titleDivider} />

        {/* Categories List */}
        <View style={styles.categoriesList}>
          {categoryDetails.map((category, index) => (
            <View key={category.id}>
              <Pressable style={styles.categoryRow}>
                <View style={styles.categoryLeft}>
                  <View style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }} >
                    <IconSymbol name={category.icon as any} size={28} color={category.color} />
                  </View>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.categoryDescription}>{category.description}</Text>
                  </View>
                </View>
                <View style={styles.categoryRight}>
                  <IconSymbol name="chevron.right" size={18} color="#8B7D6B" />
                </View>
              </Pressable>
              {index < categoryDetails.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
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
  },
  titleDivider: {
    height: 1,
    backgroundColor: '#2B2B2B',
    marginHorizontal: 20,
    marginBottom: 8,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  // iconContainer removed - using inline wrapper for SVG icons
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '400',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 13,
    color: '#6B5D4F',
  },
  categoryRight: {
    paddingLeft: 8,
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
