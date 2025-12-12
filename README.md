# 🏆 FleeKQy Party Applaud Meter

A real-time applause measurement web app for competitions, talent shows, and events. Built with React and the Web Audio API.

**Made in EQua Studios with ❤️**

---

## 📸 Screenshots

### 1. Competition Management Screen
![Competition Management](./screenshots/competitions-screen.png)

The main dashboard where you can:
- Create multiple competitions
- View existing competitions with contestant counts
- Open or delete competitions

### 2. Empty Competition Screen
![Empty Competition](./screenshots/empty-competition.png)

When you first create a competition:
- Add contestants one by one
- Clean interface ready for your event

### 3. Contestants List
![Contestants List](./screenshots/contestants-list.png)

Manage your contestants:
- See all participants
- Track judging status
- Judge button to start measuring applause
- Delete contestants if needed

### 4. Ready to Judge
![Ready to Judge](./screenshots/ready-to-judge.png)

Before starting:
- Clear display of contestant being judged
- "Start Listening" button to activate microphone
- Simple, focused interface

### 5. Listening - Clap 1
![Listening Clap 1](./screenshots/listening-clap-1.png)

Real-time audio monitoring:
- **Current** meter shows live audio level (blue bar)
- **Peak** meter captures the loudest moment (orange/red bar)
- "Capture Clap 1" button to record the peak
- Visual feedback with animated bars
- Cancel option available

### 6. Listening - Clap 2
![Listening Clap 2](./screenshots/listening-clap-2.png)

Second clap measurement:
- Same interface for consistency
- Peak resets for fresh measurement
- Automatic progress tracking (Clap 2 of 2)

### 7. Results Summary
![Results Summary](./screenshots/results-summary.png)

After both claps:
- First clap reading displayed
- Second clap reading displayed
- **Average Score** calculated automatically in large, prominent display
- "Save Score" button to record the final result
- Option to cancel and redo

### 8. Ranked Leaderboard
![Ranked Leaderboard](./screenshots/ranked-leaderboard.png)

After judging contestants:
- Automatic ranking (#1, #2, etc.)
- Scores displayed in decibels (dB)
- Real-time sorting by score
- Re-judge option for any contestant

### 9. Winner Announcement
![Winner Announcement](./screenshots/winner-announcement.png)

When all contestants are judged:
- Prominent "Winner!" banner with trophy icon
- Winner's name in large, bold text
- Final winning score displayed
- Golden color scheme for celebration
- Leaderboard remains visible above

---

## ✨ Features

### 🎤 Real-Time Audio Measurement
- Uses your device's microphone to measure applause
- Live audio visualization with dual meters
- Captures peak decibel levels automatically
- No manual input needed!

### 🏅 Competition Management
- Create unlimited competitions
- Add multiple contestants per competition
- Track judging progress for each participant

### 📊 Fair Judging System
- Two-clap measurement for accuracy
- Automatic averaging of results
- Real-time visual feedback
- Clear progress indicators

### 🏆 Automatic Rankings
- Live leaderboard updates
- Automatic sorting by score
- Visual ranking indicators
- Winner announcement when complete

### 🎨 Beautiful Interface
- Vibrant gradient background
- Color-coded feedback
- Smooth animations
- Intuitive navigation

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- A device with a microphone

### Installation

1. **Clone or download the project**
```bash
mkdir applaud-meter
cd applaud-meter
```

2. **Initialize React with Vite**
```bash
npm create vite@latest . -- --template react
```

3. **Install dependencies**
```bash
npm install
npm install lucide-react
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

4. **Configure Tailwind CSS**

Create/update `tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Create/update `postcss.config.js`:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

5. **Update your CSS**

Replace `src/index.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

6. **Replace `src/App.jsx`** with the Applaud Meter code

7. **Start the development server**
```bash
npm run dev
```

8. **Open in browser**
- Navigate to `http://localhost:5173`
- **Allow microphone access** when prompted

---

## 🎯 How to Use

### Setting Up a Competition

1. **Create a Competition**
   - Enter a competition name (e.g., "Talent Show 2024")
   - Click "+ Add"

2. **Add Contestants**
   - Open the competition
   - Enter contestant names one by one
   - Click "+ Add" for each

### Judging Process

3. **Start Judging**
   - Click "Judge" button next to a contestant's name
   - Click "Start Listening" to activate microphone
   - Allow microphone access if prompted

4. **Measure First Clap**
   - Have the audience clap/cheer
   - Watch the meters fill up
   - Click "Capture Clap 1" to record the peak

5. **Measure Second Clap**
   - Automatically prompts for second measurement
   - Click "Measure Second Clap"
   - Have the audience clap/cheer again
   - Click "Capture Clap 2"

6. **Save Results**
   - Review both clap measurements
   - Check the calculated average
   - Click "Save Score"

### Viewing Results

7. **Check Leaderboard**
   - Contestants automatically ranked by score
   - Highest score appears at top with #1 badge
   - Continue judging remaining contestants

8. **See Winner**
   - Once all contestants are judged
   - Winner announcement automatically appears
   - Shows winner's name and final score

---

## 🔧 Technical Details

### Technologies Used
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Web Audio API** - Microphone access and audio analysis

### How Audio Measurement Works

The app uses the browser's Web Audio API to:
1. Access the device microphone
2. Analyze audio frequency data in real-time
3. Calculate volume levels
4. Convert to a decibel-like scale (0-120)
5. Track and capture peak levels

### Browser Compatibility

Works in modern browsers that support:
- Web Audio API
- MediaDevices API (microphone access)
- ES6+ JavaScript

**Recommended browsers:**
- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

**Note:** Microphone access requires:
- `localhost` or `https://` connection
- User permission granted

---

## 📝 Tips for Best Results

### For Accurate Measurements
- Use the app in a quiet environment when possible
- Position the device microphone toward the audience
- Keep consistent distance from sound source
- Ensure microphone isn't blocked or covered

### For Smooth Competition Flow
- Test microphone access before the event starts
- Create competition and add all contestants beforehand
- Practice the judging flow with a test contestant
- Have a backup device ready

### For Fair Judging
- Use two claps to account for variation
- Keep audience position consistent
- Judge all contestants in same conditions
- Allow time between contestants for audience to reset

---

## 🐛 Troubleshooting

### Microphone Not Working
- Check browser permissions (camera icon in address bar)
- Ensure no other app is using the microphone
- Try refreshing the page
- Check your device microphone settings

### Low or No Audio Reading
- Speak or clap near the microphone to test
- Check device volume/input level settings
- Try a different browser
- Ensure microphone isn't muted

### Styling Not Appearing
- Clear browser cache
- Restart dev server: `npm run dev`
- Verify Tailwind CSS installation
- Check `index.css` has `@tailwind` directives

---

## 🎨 Customization Ideas

- Change color scheme in component classes
- Adjust decibel scale range (currently 0-120)
- Modify number of claps required (currently 2)
- Add export functionality for results
- Implement different scoring algorithms
- Add sound effects for captures/winners

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🤝 Contributing

Feel free to fork, modify, and use this project for your events!

---

## 💬 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Verify your setup matches the installation steps
3. Test in a different browser
4. Ensure microphone permissions are granted

---

**Built with ❤️ by EQua Studios**

Perfect for talent shows, karaoke competitions, party games, and any event where you need to measure audience reaction! 🎉