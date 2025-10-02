import { CultureIcon } from '@/components/lesson-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.7;
const CARD_HEIGHT = CARD_WIDTH * 1.2;
const SPACING = 20;

interface OnboardingSlide {
  id: string;
  title: string;
  lugandaTitle?: string;
  englishTitle?: string;
  description: string;
  icon?: React.ComponentType<{ size: number; color: string }>;
  image?: any; // For custom images
  color: string;
}

const slides: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Gyebaleko! Jambo!',
    description: '', // Custom rendering in component
    image: require('@/assets/images/wankaaci.png'),
    color: '#4A7C59',
  },
  {
    id: '2',
    title: 'Learn at Your Pace',
    description: 'Start with the basics or jump to advanced topics. Track your progress as you master Luganda.',
    image: require('@/assets/images/building.png'),
    color: '#C17B5C',
  },
  {
    id: '3',
    title: 'Build Vocabulary',
    description: 'Learn essential words and phrases for everyday conversations with native speakers.',
    image: require('@/assets/images/cathedral.png'),
    color: '#7B8FA3',
  },
  {
    id: '4',
    title: 'Discover Culture',
    description: 'Immerse yourself in Luganda culture, traditions, and the rich history of the language.',
    icon: CultureIcon,
    color: '#8B6B47',
  },
];

interface CardItemProps {
  item: OnboardingSlide;
  index: number;
  animatedIndex: SharedValue<number>;
}

const CardItem = ({ item, index, animatedIndex }: CardItemProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const position = index - animatedIndex.value;
    
    // Only show current card
    if (Math.abs(position) > 0.5) {
      return {
        opacity: 0,
        transform: [{ scale: 0.8 }],
      };
    }
    
    // Scale: center card is full size
    const scale = interpolate(
      Math.abs(position),
      [0, 0.5],
      [1, 0.8],
      Extrapolation.CLAMP
    );
    
    // Rotation for smooth transition
    const rotateZ = interpolate(
      position,
      [-0.5, 0, 0.5],
      [-5, 0, 5],
      Extrapolation.CLAMP
    );
    
    // Horizontal position
    const translateX = interpolate(
      position,
      [-0.5, 0, 0.5],
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      Extrapolation.CLAMP
    );
    
    // Opacity
    const opacity = interpolate(
      Math.abs(position),
      [0, 0.5],
      [1, 0],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX },
        { scale },
        { rotateZ: `${rotateZ}deg` },
      ],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.iconContainer}>
        {item.image ? (
          <Animated.Image 
            source={item.image} 
            style={styles.cardImage}
            resizeMode="cover"
          />
        ) : item.icon ? (
          <item.icon size={120} color={item.color} />
        ) : null}
      </View>
    </Animated.View>
  );
};

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const animatedIndex = useSharedValue(0);
  const router = useRouter();

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      animatedIndex.value = withSpring(nextIndex, {
        damping: 20,
        stiffness: 90,
      });
    } else {
      completeOnboarding();
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      animatedIndex.value = withSpring(prevIndex, {
        damping: 20,
        stiffness: 90,
      });
    }
  };

  const skip = () => {
    completeOnboarding();
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      router.replace('/name-input');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      router.replace('/name-input');
    }
  };

  // Swipe gesture
  const panGesture = Gesture.Pan()
    .onEnd((event) => {
      'worklet';
      const swipeThreshold = 50;
      if (event.translationX < -swipeThreshold) {
        // Swipe left - go to next
        runOnJS(goToNext)();
      } else if (event.translationX > swipeThreshold) {
        // Swipe right - go to previous
        runOnJS(goToPrevious)();
      }
    });

  const currentSlide = slides[currentIndex];

  return (
    <GestureDetector gesture={panGesture}>
      <SafeAreaView style={styles.container}>
        {/* Cards Container */}
        <View style={styles.cardsContainer}>
          <View style={styles.cardStack}>
            {slides.map((item, index) => (
              <CardItem
                key={item.id}
                item={item}
                index={index}
                animatedIndex={animatedIndex}
              />
            ))}
          </View>
        </View>

        {/* Text Content Below Cards */}
        <View style={styles.textContainer}>
        <Text style={styles.title}>{currentSlide.title}</Text>
        {currentSlide.id === '1' ? (
          <View>
            <Text style={styles.description}>
              Tukwaniliza ku Gandalingo! Yiga Olulimi Oluganda ng'oyita mu njigiriza eyomulembe ne ekisasayizi ezomulembe.
            </Text>
            <Text style={styles.title}>Hello!</Text>
            <Text style={styles.description}>
              Welcome to Gandalingo! Learn Luganda through interactive lessons and engaging exercises.
            </Text>
          </View>
        ) : (
          <Text style={styles.description}>{currentSlide.description}</Text>
        )}
      </View>

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? '#2B2B2B' : '#D4C4B0',
                width: index === currentIndex ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomContainer}>
        {currentIndex < slides.length - 1 ? (
          <>
            <TouchableOpacity onPress={skip} style={styles.skipButton}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goToNext} style={styles.nextButton}>
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity onPress={completeOnboarding} style={styles.getStartedButton}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  cardsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
  },
  cardStack: {
    width: 320,
    height: 320,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    marginBottom: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    paddingHorizontal: 40,
    paddingTop: 10,
    paddingBottom: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2B2B2B',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D4C4B0',
  },
  bottomContainer: {
    paddingHorizontal: 30,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  skipText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  prevButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8DCC8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prevText: {
    fontSize: 24,
    color: '#2B2B2B',
  },
  nextButton: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    backgroundColor: '#2B2B2B',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    fontSize: 16,
    color: '#F5F1E8',
    fontWeight: '600',
  },
  getStartedButton: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: '#2B2B2B',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStartedText: {
    fontSize: 18,
    color: '#F5F1E8',
    fontWeight: '700',
  },
});
