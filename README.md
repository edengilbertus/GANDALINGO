# GANDALINGO 🇺🇬

A beautiful, minimalist Luganda language learning app built with React Native and Expo. Learn Luganda (the primary language of Uganda's Buganda kingdom) through interactive lessons, quizzes, and progress tracking.

## 🌟 Features

### Learn Section
- **Structured Lessons**: Organized by difficulty (Beginner, Intermediate, Advanced)
- **Rich Content**: Vocabulary, phrases, and pronunciation guides
- **Categories**: Basics, People, Daily Life, Grammar, and Culture
- **Audio Support**: Pronunciation guides for every word and phrase

### Practice Section
- **Interactive Quizzes**: Multiple choice and translation exercises
- **Instant Feedback**: Explanations for correct and incorrect answers
- **Progress Tracking**: See your quiz scores and improvement over time

### Progress Tracking
- **Statistics Dashboard**: Track your streak, points, and level
- **Achievements**: Unlock badges as you learn
- **Activity Feed**: Review your recent learning activities
- **Visual Progress**: Bar charts showing lesson completion

## 📱 Screens

1. **Learn (Home)** - Browse all lessons organized by difficulty level
2. **Lesson Detail** - Study vocabulary and phrases with pronunciations
3. **Quiz** - Practice what you've learned with interactive questions
4. **Progress** - View your stats, achievements, and recent activity

## 🎨 Design

Inspired by minimalist e-commerce design, featuring:
- **Custom Icon System**: Hand-crafted icons built with React Native (no emojis!)
- Warm beige/cream color palette (#E8DFD4 background)
- Clean typography with clear hierarchy
- Card-based layouts for content
- Subtle borders and shadows
- Accessible contrast ratios

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or bun
- Expo Go app (for mobile testing)

### Installation

```bash
# Install dependencies
npm install
# or
bun install

# Start the development server
npm start
# or
bun start
```

### Running the App

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Web Browser**: Press `w` in the terminal
- **Physical Device**: Scan the QR code with Expo Go app

## 📚 Luganda Content

The app includes lessons covering:

### Beginner
- Greetings (Wasuze otya nno, Osiibye otya, etc.)
- Numbers (Emu, Bbiri, Ssatu...)
- Family (Taata, Maama, Mwana...)

### Intermediate
- Food & Dining (Matooke, Posho, Emmere...)
- Common Verbs (Okugenda, Okujja, Okulya...)

### Advanced
- Cultural Expressions
- Complex phrases and idioms

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Language**: TypeScript
- **Styling**: StyleSheet (React Native)
- **Icons**: SF Symbols via expo-symbols

## 📂 Project Structure

```
GANDALINGO/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Learn/Home screen
│   │   └── explore.tsx        # Progress screen
│   ├── lesson/[id].tsx        # Dynamic lesson detail
│   ├── quiz/[id].tsx          # Dynamic quiz screen
│   └── _layout.tsx            # Root layout with theme
├── constants/
│   └── luganda-data.ts        # All lesson data
├── components/
│   └── ui/                    # Reusable UI components
└── assets/                    # Images and fonts
```

## 🎯 Future Enhancements

- [ ] Audio playback for pronunciations
- [ ] Spaced repetition system
- [ ] Offline support
- [ ] Social features (leaderboards, friends)
- [ ] More lesson content
- [ ] Speaking practice with voice recognition
- [ ] Daily challenges
- [ ] Push notifications for streak reminders
- [ ] Dark mode support

## 🤝 Contributing

Contributions are welcome! Areas that need help:
- Adding more Luganda lessons and vocabulary
- Audio recordings by native speakers
- UI/UX improvements
- Bug fixes and performance optimizations

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Luganda language content curated with respect to Buganda culture
- Design inspired by minimalist mobile UI patterns
- Built with React Native and Expo for cross-platform compatibility

---

**Webale nnyo!** (Thank you very much!) 🎉
