import { IconSymbol } from '@/components/ui/icon-symbol';
import { LESSONS, QUIZZES } from '@/constants/luganda-data';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const quiz = QUIZZES.find(q => q.lessonId === id);
  const lesson = LESSONS.find(l => l.id === id);

  if (!quiz || !lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Quiz not available yet</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>GO BACK</Text>
        </Pressable>
      </View>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowExplanation(true);
    
    if (answer === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Quiz Complete',
            headerStyle: { backgroundColor: '#E8DFD4' },
            headerTintColor: '#2B2B2B',
            headerShadowVisible: false,
          }}
        />
        <View style={styles.container}>
          <View style={styles.completionContainer}>
            <IconSymbol 
              name={percentage >= 70 ? "checkmark.circle.fill" : "xmark.circle.fill"} 
              size={80} 
              color={percentage >= 70 ? "#4A7C59" : "#C4554F"} 
            />
            <Text style={styles.completionTitle}>
              {percentage >= 70 ? 'Bulungi nnyo!' : 'Keep Practicing!'}
            </Text>
            <Text style={styles.completionSubtitle}>
              {percentage >= 70 ? 'Excellent work!' : 'You can do better!'}
            </Text>
            
            <View style={styles.scoreCard}>
              <Text style={styles.scoreText}>{score} / {quiz.questions.length}</Text>
              <Text style={styles.percentageText}>{percentage}%</Text>
            </View>

            <View style={styles.buttonGroup}>
              <Pressable style={styles.retryButton} onPress={handleRetry}>
                <Text style={styles.retryButtonText}>TRY AGAIN</Text>
              </Pressable>
              
              <Pressable 
                style={styles.continueButton} 
                onPress={() => router.push('/(tabs)')}
              >
                <Text style={styles.continueButtonText}>CONTINUE LEARNING</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `${lesson.title} Quiz`,
          headerStyle: { backgroundColor: '#E8DFD4' },
          headerTintColor: '#2B2B2B',
          headerShadowVisible: false,
        }}
      />
      <View style={styles.container}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            Question {currentQuestion + 1} of {quiz.questions.length}
          </Text>
        </View>

        <ScrollView style={styles.content}>
          {/* Question */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>{question.question}</Text>
          </View>

          {/* Options */}
          {question.type === 'multiple-choice' && question.options && (
            <View style={styles.optionsContainer}>
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === question.correctAnswer;
                const showResult = showExplanation;

                let buttonStyle: any[] = [styles.optionButton];
                if (showResult) {
                  if (isCorrect) {
                    buttonStyle.push(styles.correctOption);
                  } else if (isSelected && !isCorrect) {
                    buttonStyle.push(styles.incorrectOption);
                  }
                } else if (isSelected) {
                  buttonStyle.push(styles.selectedOption);
                }

                return (
                  <Pressable
                    key={index}
                    style={buttonStyle}
                    onPress={() => !showExplanation && handleAnswer(option)}
                    disabled={showExplanation}
                  >
                    <Text style={styles.optionText}>{option}</Text>
                    {showResult && isCorrect && (
                      <IconSymbol name="checkmark.circle.fill" size={24} color="#4A7C59" />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <IconSymbol name="xmark.circle.fill" size={24} color="#C4554F" />
                    )}
                  </Pressable>
                );
              })}
            </View>
          )}

          {/* Translation Input */}
          {question.type === 'translation' && !showExplanation && (
            <View style={styles.inputContainer}>
              <Pressable 
                style={styles.optionButton}
                onPress={() => handleAnswer(question.correctAnswer)}
              >
                <Text style={styles.optionText}>Show Answer</Text>
              </Pressable>
            </View>
          )}

          {/* Explanation */}
          {showExplanation && question.explanation && (
            <View style={styles.explanationCard}>
              <View style={styles.explanationHeader}>
                <IconSymbol name="lightbulb.fill" size={20} color="#6B5D4F" />
                <Text style={styles.explanationTitle}>Explanation</Text>
              </View>
              <Text style={styles.explanationText}>{question.explanation}</Text>
            </View>
          )}

          {/* Next Button */}
          {showExplanation && (
            <Pressable style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>
                {currentQuestion < quiz.questions.length - 1 ? 'NEXT QUESTION' : 'FINISH QUIZ'}
              </Text>
              <IconSymbol name="arrow.right" size={20} color="#E8DFD4" />
            </Pressable>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  progressContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#D4C4B0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4A7C59',
  },
  progressText: {
    fontSize: 13,
    color: '#6B5D4F',
    textAlign: 'center',
  },
  questionContainer: {
    marginBottom: 32,
  },
  questionText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2B2B2B',
    lineHeight: 32,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  optionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5EFE7',
    padding: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D4C4B0',
  },
  selectedOption: {
    borderColor: '#6B5D4F',
    backgroundColor: '#E8DFD4',
  },
  correctOption: {
    borderColor: '#4A7C59',
    backgroundColor: '#E8F5E9',
  },
  incorrectOption: {
    borderColor: '#C4554F',
    backgroundColor: '#FFEBEE',
  },
  optionText: {
    fontSize: 18,
    color: '#2B2B2B',
    flex: 1,
  },
  inputContainer: {
    marginBottom: 24,
  },
  explanationCard: {
    backgroundColor: '#F5EFE7',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4C4B0',
    marginBottom: 24,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  explanationText: {
    fontSize: 15,
    color: '#5A4D3F',
    lineHeight: 22,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2B2B2B',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
    marginBottom: 40,
  },
  nextButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E8DFD4',
    letterSpacing: 1,
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  completionTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2B2B2B',
    marginTop: 24,
    marginBottom: 8,
  },
  completionSubtitle: {
    fontSize: 18,
    color: '#6B5D4F',
    marginBottom: 32,
  },
  scoreCard: {
    backgroundColor: '#F5EFE7',
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#D4C4B0',
    minWidth: 200,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  percentageText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#6B5D4F',
  },
  buttonGroup: {
    gap: 12,
    width: '100%',
  },
  retryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2B2B2B',
    alignItems: 'center',
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2B2B2B',
    letterSpacing: 1,
  },
  continueButton: {
    backgroundColor: '#2B2B2B',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E8DFD4',
    letterSpacing: 1,
  },
  errorText: {
    fontSize: 18,
    color: '#2B2B2B',
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#2B2B2B',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginHorizontal: 24,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E8DFD4',
    letterSpacing: 1,
    textAlign: 'center',
  },
});
