# Custom Icon System for GANDALINGO

## Overview

Instead of using emojis, GANDALINGO now features a **custom-designed icon system** built with React Native Views. This gives you complete control over the design, ensuring consistency across platforms and the ability to match your brand perfectly.

## 🎨 Icon Design Philosophy

Each icon is:
- **Minimalist**: Simple geometric shapes
- **Scalable**: Works at any size (16px - 64px+)
- **Customizable**: Easy to change colors and proportions
- **Unique**: Represents the lesson content clearly

## 📐 How Icons Are Built

All icons are created using React Native's `<View>` component with StyleSheet properties:
- **Positioning**: `position: 'absolute'` for layering
- **Shapes**: `borderRadius` for circles, rectangles for lines
- **Colors**: Single `color` prop for consistency
- **Scaling**: All dimensions are based on the `size` prop

## 🛠 Creating Your Own Icons

### Basic Structure

```tsx
export const YourIcon = ({ size = 32, color = '#2B2B2B' }: IconProps) => (
  <View style={[styles.iconBase, { width: size, height: size }]}>
    {/* Your icon shapes here */}
  </View>
);
```

### Design Tips

1. **Use Proportions**: Always multiply by `size` to keep icons scalable
   ```tsx
   width: size * 0.5  // 50% of icon size
   height: size * 0.7 // 70% of icon size
   ```

2. **Keep It Simple**: 2-4 shapes maximum for clarity
3. **Maintain Visual Weight**: Ensure all icons feel balanced
4. **Test at Multiple Sizes**: Check at 24px, 32px, and 48px

### Example: Creating a Book Icon

```tsx
export const BookIcon = ({ size = 32, color = '#2B2B2B' }: IconProps) => (
  <View style={[styles.iconBase, { width: size, height: size }]}>
    {/* Book cover */}
    <View style={{
      width: size * 0.6,
      height: size * 0.7,
      backgroundColor: color,
      borderRadius: size * 0.05,
    }} />
    {/* Pages effect */}
    <View style={{
      position: 'absolute',
      width: size * 0.55,
      height: size * 0.65,
      backgroundColor: '#F5EFE7',
      borderRadius: size * 0.03,
      left: size * 0.05,
      top: size * 0.05,
      borderWidth: size * 0.02,
      borderColor: color,
    }} />
    {/* Bookmark */}
    <View style={{
      position: 'absolute',
      width: size * 0.08,
      height: size * 0.3,
      backgroundColor: color,
      top: 0,
      left: size * 0.45,
    }} />
  </View>
);
```

## 📦 Current Icons

### 1. Greetings Icon
- **Design**: Speech bubble with tail
- **Concept**: Communication and conversation
- **Shapes**: Rounded rectangle + triangular tail

### 2. Numbers Icon
- **Design**: Grid of 6 dots (3x2)
- **Concept**: Counting and quantity
- **Shapes**: 6 circular dots

### 3. Family Icon
- **Design**: Three figures (two adults, one child)
- **Concept**: Family unit
- **Shapes**: Circles (heads) + rounded rectangles (bodies)

### 4. Food Icon
- **Design**: Plate with fork and knife
- **Concept**: Dining and meals
- **Shapes**: Circle (plate) + vertical lines (utensils)

### 5. Verbs Icon
- **Design**: Circular arrow showing motion
- **Concept**: Action and movement
- **Shapes**: Curved arrow with arrowhead

### 6. Culture Icon
- **Design**: Traditional drum
- **Concept**: Ugandan heritage
- **Shapes**: Cylinder with decorative lines

## 🔧 Adding New Icons

### Step 1: Create the Icon Component

Add to `/components/lesson-icons.tsx`:

```tsx
export const YourNewIcon = ({ size = 32, color = '#2B2B2B' }: IconProps) => (
  <View style={[styles.iconBase, { width: size, height: size }]}>
    {/* Your design here */}
  </View>
);
```

### Step 2: Add to Icon Mapping

```tsx
export const LessonIcons = {
  'beginner-1': GreetingsIcon,
  'beginner-2': NumbersIcon,
  // ... existing icons
  'your-lesson-id': YourNewIcon, // Add your icon
};
```

### Step 3: Use in Lesson Data

Update `/constants/luganda-data.ts`:

```tsx
{
  id: 'your-lesson-id',
  title: 'Your Lesson',
  category: 'Category',
  level: 'beginner',
  icon: 'your-lesson-id', // Reference the icon
  vocabulary: [...],
}
```

## 🎨 Customization Options

### Change Icon Colors

You can use different colors for different lessons:

```tsx
{IconComponent && <IconComponent size={28} color="#4A7C59" />}
```

### Color Themes by Level

```tsx
const iconColor = lesson.level === 'beginner' ? '#4A7C59' 
  : lesson.level === 'intermediate' ? '#E85D2D' 
  : '#6B5D4F';

<IconComponent size={28} color={iconColor} />
```

### Add Background Colors

In the icon container:

```tsx
<View style={[styles.iconContainer, { 
  backgroundColor: '#E8F5E9', // Light green
  borderColor: '#4A7C59' 
}]}>
  <IconComponent size={28} color="#4A7C59" />
</View>
```

## 💡 Design Inspiration

When creating new icons, consider:

1. **Symbolic Representation**: What object/symbol represents this lesson?
2. **Cultural Relevance**: Use Ugandan symbols where appropriate
3. **Geometric Simplicity**: Break complex ideas into simple shapes
4. **Visual Hierarchy**: Main shape + 1-2 detail elements

### Good Icon Examples:
- ✅ Book icon for reading lessons
- ✅ Calendar for time-related content
- ✅ Globe for geography/location
- ✅ Musical note for pronunciation

### Avoid:
- ❌ Too much detail (won't scale well)
- ❌ Text or letters (not universal)
- ❌ Overly complex shapes

## 🔍 Testing Your Icons

1. **Size Test**: Render at 20px, 32px, 48px, 64px
2. **Color Test**: Try with light and dark backgrounds
3. **Clarity Test**: Show to someone unfamiliar - can they guess the meaning?
4. **Consistency Test**: Do all icons have similar visual weight?

## 📱 Where Icons Appear

Your custom icons are used in:
- ✅ Home screen lesson list
- ✅ Search results
- ✅ Category browsing (when implemented)
- ✅ Lesson detail headers (future enhancement)

## 🚀 Advanced Techniques

### Animated Icons

You can add animations using React Native Reanimated:

```tsx
import Animated, { useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';

export const AnimatedIcon = ({ size = 32, color = '#2B2B2B' }: IconProps) => {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: withRepeat(withTiming('360deg', { duration: 2000 }), -1) }
    ],
  }));

  return (
    <Animated.View style={[styles.iconBase, { width: size, height: size }, animatedStyle]}>
      {/* Icon content */}
    </Animated.View>
  );
};
```

### Gradient Colors

For more complex styling, you could integrate `react-native-linear-gradient`:

```tsx
import LinearGradient from 'react-native-linear-gradient';

<LinearGradient colors={['#4A7C59', '#6B9D7C']} style={styles.iconContainer}>
  <IconComponent size={28} color="#FFF" />
</LinearGradient>
```

## 📚 Resources

- [React Native View Documentation](https://reactnative.dev/docs/view)
- [StyleSheet Properties](https://reactnative.dev/docs/style)
- [Icon Design Best Practices](https://material.io/design/iconography/system-icons.html)

---

**Happy icon designing! 🎨**

Your custom icons make GANDALINGO truly unique and professional!
