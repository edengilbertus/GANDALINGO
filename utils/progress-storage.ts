import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProgress {
  completedLessons: string[]; // Array of lesson IDs
  lessonScores: { [lessonId: string]: number }; // Lesson ID -> score (0-100)
  totalPoints: number;
  currentStreak: number;
  lastActivityDate: string; // ISO date string
  level: number;
  achievements: string[]; // Array of achievement IDs
  userName: string;
  startDate: string; // ISO date string when user started
  activityHistory: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'lesson_completed' | 'points_earned' | 'streak_achieved' | 'achievement_unlocked';
  title: string;
  timestamp: string; // ISO date string
  points?: number;
  lessonId?: string;
}

const STORAGE_KEYS = {
  USER_PROGRESS: 'userProgress',
  USER_NAME: 'userName',
  HAS_COMPLETED_ONBOARDING: 'hasCompletedOnboarding',
};

// Initialize default progress
const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  lessonScores: {},
  totalPoints: 0,
  currentStreak: 0,
  lastActivityDate: new Date().toISOString(),
  level: 1,
  achievements: [],
  userName: '',
  startDate: new Date().toISOString(),
  activityHistory: [],
};

// Get user progress
export async function getUserProgress(): Promise<UserProgress> {
  try {
    const progressJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (progressJson) {
      const progress = JSON.parse(progressJson);
      // Update streak if needed
      return updateStreak(progress);
    }
    return DEFAULT_PROGRESS;
  } catch (error) {
    console.error('Error loading user progress:', error);
    return DEFAULT_PROGRESS;
  }
}

// Save user progress
export async function saveUserProgress(progress: UserProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving user progress:', error);
  }
}

// Complete a lesson
export async function completeLesson(lessonId: string, score: number): Promise<UserProgress> {
  const progress = await getUserProgress();
  
  // Add to completed lessons if not already there
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  
  // Update score
  progress.lessonScores[lessonId] = Math.max(progress.lessonScores[lessonId] || 0, score);
  
  // Add points
  const pointsEarned = Math.round(score * 2); // 2 points per percentage point
  progress.totalPoints += pointsEarned;
  
  // Update level (every 500 points = new level)
  progress.level = Math.floor(progress.totalPoints / 500) + 1;
  
  // Update activity
  progress.lastActivityDate = new Date().toISOString();
  progress.activityHistory.unshift({
    id: Date.now().toString(),
    type: 'lesson_completed',
    title: `Completed lesson`,
    timestamp: new Date().toISOString(),
    lessonId,
  });
  
  if (pointsEarned > 0) {
    progress.activityHistory.unshift({
      id: (Date.now() + 1).toString(),
      type: 'points_earned',
      title: `Earned ${pointsEarned} points`,
      timestamp: new Date().toISOString(),
      points: pointsEarned,
    });
  }
  
  // Keep only last 20 activities
  progress.activityHistory = progress.activityHistory.slice(0, 20);
  
  // Check for achievements
  progress.achievements = checkAchievements(progress);
  
  await saveUserProgress(progress);
  return progress;
}

// Update streak based on last activity date
function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActivity = new Date(progress.lastActivityDate);
  lastActivity.setHours(0, 0, 0, 0);
  
  const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 0) {
    // Same day, keep streak
    return progress;
  } else if (daysDiff === 1) {
    // Next day, increment streak
    progress.currentStreak += 1;
    progress.lastActivityDate = new Date().toISOString();
    
    // Check for streak achievements
    if (progress.currentStreak === 5 && !progress.achievements.includes('streak_5')) {
      progress.achievements.push('streak_5');
      progress.activityHistory.unshift({
        id: Date.now().toString(),
        type: 'streak_achieved',
        title: '5 day streak achieved!',
        timestamp: new Date().toISOString(),
      });
    }
    if (progress.currentStreak === 30 && !progress.achievements.includes('streak_30')) {
      progress.achievements.push('streak_30');
      progress.activityHistory.unshift({
        id: Date.now().toString(),
        type: 'streak_achieved',
        title: '30 day streak achieved!',
        timestamp: new Date().toISOString(),
      });
    }
  } else {
    // Streak broken
    progress.currentStreak = 0;
  }
  
  return progress;
}

// Check and unlock achievements
function checkAchievements(progress: UserProgress): string[] {
  const achievements = [...progress.achievements];
  
  // First Steps - Complete first lesson
  if (progress.completedLessons.length >= 1 && !achievements.includes('first_steps')) {
    achievements.push('first_steps');
    progress.activityHistory.unshift({
      id: Date.now().toString(),
      type: 'achievement_unlocked',
      title: 'Achievement: First Steps',
      timestamp: new Date().toISOString(),
    });
  }
  
  // Word Master - Learn 50 words (estimate 10 words per lesson)
  if (progress.completedLessons.length >= 5 && !achievements.includes('word_master')) {
    achievements.push('word_master');
    progress.activityHistory.unshift({
      id: Date.now().toString(),
      type: 'achievement_unlocked',
      title: 'Achievement: Word Master',
      timestamp: new Date().toISOString(),
    });
  }
  
  // Perfect Score - Get 100% on a quiz
  const hasPerfectScore = Object.values(progress.lessonScores).some(score => score === 100);
  if (hasPerfectScore && !achievements.includes('perfect_score')) {
    achievements.push('perfect_score');
    progress.activityHistory.unshift({
      id: Date.now().toString(),
      type: 'achievement_unlocked',
      title: 'Achievement: Perfect Score',
      timestamp: new Date().toISOString(),
    });
  }
  
  // Polyglot - Complete all lessons (assuming 7 lessons for now)
  if (progress.completedLessons.length >= 7 && !achievements.includes('polyglot')) {
    achievements.push('polyglot');
    progress.activityHistory.unshift({
      id: Date.now().toString(),
      type: 'achievement_unlocked',
      title: 'Achievement: Polyglot',
      timestamp: new Date().toISOString(),
    });
  }
  
  return achievements;
}

// Logout and clear all data
export async function logoutUser(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_PROGRESS,
      STORAGE_KEYS.USER_NAME,
      STORAGE_KEYS.HAS_COMPLETED_ONBOARDING,
    ]);
  } catch (error) {
    console.error('Error logging out:', error);
  }
}

// Get user name
export async function getUserName(): Promise<string> {
  try {
    const name = await AsyncStorage.getItem(STORAGE_KEYS.USER_NAME);
    return name || '';
  } catch (error) {
    console.error('Error getting user name:', error);
    return '';
  }
}

// Format time ago
export function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
}
