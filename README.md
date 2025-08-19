# TODO List Application

A modern, responsive TODO list application built with vanilla HTML, CSS, and JavaScript. This project features a clean, dark-themed interface with dynamic task management capabilities.

## 🌐 Live Demo

**[View Live Application](https://vanillajstodoapp.netlify.app/)**

Experience the TODO list in action with the deployed version on Netlify.

## 🚀 Features

### Core Functionality

- **Add Tasks**: Click the floating "+" button to add new tasks
- **Complete Tasks**: Check off completed tasks with visual strikethrough effect
- **Edit Tasks**: Double-click any task to edit it inline
- **Delete Tasks**: Completed tasks automatically disappear after 1 second
- **Task Counter**: Real-time display of active task count

### User Interface

- **Dynamic Date Display**: Shows current day, date, and month
- **Animated Header**: Moving underline animation on the main title
- **Responsive Design**: Works seamlessly across different screen sizes
- **Floating Action Button**: Convenient "+" button for adding tasks
- **Time Stamps**: Each task shows creation time in 12-hour format

### Interactive Elements

- **Hover Effects**: Smooth transitions and visual feedback
- **Modal Input Form**: Clean overlay for task creation
- **Keyboard Support**: Enter to save, Escape to cancel while editing
- **Visual Feedback**: Tasks fade with strikethrough before removal

## 🛠️ Technology Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with OKLCH color space
- **Vanilla JavaScript**: Dynamic functionality without frameworks
- **Google Fonts**: Roboto Mono typography
- **Font Awesome**: Icon library for UI elements

## 🎨 Design Features

### Color Scheme

- **Primary Background**: Deep purple-blue (`oklch(55.2% 0.016 285.938)`)
- **Container Background**: Dark charcoal (`oklch(26.9% 0 0)`)
- **Accent Colors**: Orange highlights and green/red buttons
- **Text**: High contrast white and light gray

### Typography

- **Font Family**: Roboto Mono (monospace)
- **Responsive Sizing**: 30px headers, 20px body text
- **Font Weights**: Variable weights from 100-700

### Animations

- **Running Underline**: Continuous left-to-right animation on title
- **Smooth Transitions**: 300ms ease-in effects on interactive elements
- **Task Completion**: 1-second fade-out animation

## 📁 Project Structure

```
todo-list/
├── index.html          # Main HTML structure
├── style.css           # Complete stylesheet
├── index.js            # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Google Fonts and Font Awesome)

### Installation

1. Clone or download the project files
2. Ensure all three files are in the same directory
3. Open `index.html` in your web browser

### Usage

1. **Adding Tasks**: Click the circular "+" button
2. **Entering Tasks**: Type your task in the input field and click "Submit"
3. **Completing Tasks**: Click the checkbox next to any task
4. **Editing Tasks**: Double-click on task text to edit inline
5. **Canceling**: Use the "Cancel" button or "Escape" key

## 💻 Code Highlights

### Dynamic Date Updates

```javascript
const updateDayDateMonth = () => {
  dayAnnounce.textContent = dayArray[getDay] + ",";
  dateAnnounce.textContent = getDate + "th";
  monthAnnounce.textContent = monthArray[getMonth];
};
```

### Task Creation with Timestamps

```javascript
const now = new Date();
const displayHours = hours % 12 || 12;
const ampm = hours >= 12 ? "PM" : "AM";
time.textContent = `${displayHours}:${displayMinutes} ${ampm}`;
```

### Inline Editing System

- Double-click detection for edit mode
- Keyboard event handling for save/cancel
- Dynamic DOM manipulation

## 🎯 Key Functions

### JavaScript Functions

- `updateCount()`: Updates task counter display
- `updateDayDateMonth()`: Sets current date information
- Event listeners for add, edit, complete, and cancel actions

### CSS Features

- OKLCH color space for better color accuracy
- CSS animations and keyframes
- Flexbox layouts for responsive design
- Custom button styling and hover effects

## 📱 Responsive Design

The application is designed to work across different screen sizes with:

- Flexible container widths (max-width: 800px)
- Scalable typography
- Adaptable spacing and padding
- Mobile-friendly touch targets

## 🔧 Customization

### Color Themes

Modify the OKLCH color values in `style.css` to change the theme:

- Background colors
- Text colors
- Accent colors
- Button colors

### Typography

Change the font family by updating the Google Fonts import and CSS font-family declarations.

### Animations

Adjust animation duration and easing in the CSS keyframes and transitions.

## 🐛 Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Internet Explorer**: Not supported (modern CSS features)

## 📄 License

This project is open source and available under standard web development practices.

## 👨‍💻 Author

Created by Abhishek

---

_This TODO list application demonstrates modern web development practices with vanilla technologies, focusing on user experience, clean code, and responsive design._
