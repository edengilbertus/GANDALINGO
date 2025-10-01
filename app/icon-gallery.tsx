import {
    CultureIcon,
    FamilyIcon,
    FoodIcon,
    GreetingsIcon,
    NumbersIcon,
    VerbsIcon
} from '@/components/lesson-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

/**
 * Icon Gallery - Visual reference for all custom icons
 * 
 * This screen displays all icons at different sizes and colors
 * to help you see how they look and test consistency.
 * 
 * To view this, add it to your navigation:
 * <Stack.Screen name="icon-gallery" />
 */
export default function IconGalleryScreen() {
  const icons = [
    { name: 'Greetings', component: GreetingsIcon, description: 'Speech bubble for communication' },
    { name: 'Numbers', component: NumbersIcon, description: 'Grid of dots for counting' },
    { name: 'Family', component: FamilyIcon, description: 'Three figures representing family' },
    { name: 'Food', component: FoodIcon, description: 'Plate with utensils' },
    { name: 'Verbs', component: VerbsIcon, description: 'Circular arrow for action' },
    { name: 'Culture', component: CultureIcon, description: 'Traditional drum' },
  ];

  const sizes = [20, 28, 36, 48];
  const colors = ['#2B2B2B', '#4A7C59', '#E85D2D', '#6B5D4F'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Icon Gallery</Text>
        <Text style={styles.subtitle}>Custom icon system for GANDALINGO</Text>
      </View>

      {/* Icons by Name */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ALL ICONS</Text>
        <View style={styles.divider} />
        
        {icons.map((icon, index) => {
          const IconComponent = icon.component;
          return (
            <View key={index} style={styles.iconCard}>
              <View style={styles.iconPreview}>
                <View style={styles.iconContainer}>
                  <IconComponent size={32} color="#2B2B2B" />
                </View>
              </View>
              <View style={styles.iconInfo}>
                <Text style={styles.iconName}>{icon.name}</Text>
                <Text style={styles.iconDescription}>{icon.description}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Size Variations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SIZE VARIATIONS</Text>
        <View style={styles.divider} />
        
        {icons.map((icon, iconIndex) => {
          const IconComponent = icon.component;
          return (
            <View key={iconIndex} style={styles.variationCard}>
              <Text style={styles.variationTitle}>{icon.name}</Text>
              <View style={styles.sizeRow}>
                {sizes.map((size, sizeIndex) => (
                  <View key={sizeIndex} style={styles.sizeItem}>
                    <View style={[styles.sizeContainer, { width: size + 16, height: size + 16 }]}>
                      <IconComponent size={size} color="#2B2B2B" />
                    </View>
                    <Text style={styles.sizeLabel}>{size}px</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>

      {/* Color Variations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>COLOR VARIATIONS</Text>
        <View style={styles.divider} />
        
        {icons.slice(0, 3).map((icon, iconIndex) => {
          const IconComponent = icon.component;
          return (
            <View key={iconIndex} style={styles.variationCard}>
              <Text style={styles.variationTitle}>{icon.name}</Text>
              <View style={styles.colorRow}>
                {colors.map((color, colorIndex) => (
                  <View key={colorIndex} style={styles.colorItem}>
                    <View style={[styles.colorContainer, { borderColor: color }]}>
                      <IconComponent size={32} color={color} />
                    </View>
                    <Text style={styles.colorLabel}>{color}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>

      {/* Usage Examples */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>USAGE IN CONTEXT</Text>
        <View style={styles.divider} />
        
        <View style={styles.usageCard}>
          <Text style={styles.usageTitle}>Lesson List Item</Text>
          <View style={styles.lessonRow}>
            <View style={styles.lessonIconContainer}>
              <GreetingsIcon size={28} color="#2B2B2B" />
            </View>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>Greetings</Text>
              <Text style={styles.lessonCategory}>Basics</Text>
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>B</Text>
            </View>
          </View>
        </View>

        <View style={styles.usageCard}>
          <Text style={styles.usageTitle}>With Colored Background</Text>
          <View style={styles.lessonRow}>
            <View style={[styles.lessonIconContainer, styles.coloredBg1]}>
              <FoodIcon size={28} color="#4A7C59" />
            </View>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>Food & Dining</Text>
              <Text style={styles.lessonCategory}>Daily Life</Text>
            </View>
            <View style={[styles.levelBadge, { backgroundColor: '#4A7C59' }]}>
              <Text style={[styles.levelBadgeText, { color: '#FFF' }]}>I</Text>
            </View>
          </View>
        </View>

        <View style={styles.usageCard}>
          <Text style={styles.usageTitle}>With Accent Color</Text>
          <View style={styles.lessonRow}>
            <View style={[styles.lessonIconContainer, styles.coloredBg2]}>
              <CultureIcon size={28} color="#E85D2D" />
            </View>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>Cultural Expressions</Text>
              <Text style={styles.lessonCategory}>Culture</Text>
            </View>
            <View style={[styles.levelBadge, { backgroundColor: '#E85D2D' }]}>
              <Text style={[styles.levelBadgeText, { color: '#FFF' }]}>A</Text>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B5D4F',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B2B2B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#D4C4B0',
    marginBottom: 16,
  },
  iconCard: {
    flexDirection: 'row',
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4C4B0',
    alignItems: 'center',
  },
  iconPreview: {
    marginRight: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 4,
    backgroundColor: '#E8DFD4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  iconInfo: {
    flex: 1,
  },
  iconName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  iconDescription: {
    fontSize: 13,
    color: '#6B5D4F',
  },
  variationCard: {
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  variationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 12,
  },
  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sizeItem: {
    alignItems: 'center',
  },
  sizeContainer: {
    backgroundColor: '#E8DFD4',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginBottom: 4,
  },
  sizeLabel: {
    fontSize: 11,
    color: '#6B5D4F',
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  colorItem: {
    alignItems: 'center',
  },
  colorContainer: {
    width: 56,
    height: 56,
    backgroundColor: '#E8DFD4',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 2,
    marginBottom: 4,
  },
  colorLabel: {
    fontSize: 9,
    color: '#6B5D4F',
  },
  usageCard: {
    backgroundColor: '#F5EFE7',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4C4B0',
  },
  usageTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B5D4F',
    marginBottom: 12,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#E8DFD4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4C4B0',
    marginRight: 12,
  },
  coloredBg1: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4A7C59',
  },
  coloredBg2: {
    backgroundColor: '#FFE8E0',
    borderColor: '#E85D2D',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#2B2B2B',
    marginBottom: 2,
  },
  lessonCategory: {
    fontSize: 12,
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
  footer: {
    height: 40,
  },
});
