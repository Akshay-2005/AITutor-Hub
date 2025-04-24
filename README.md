# AITutor Hub - AI/ML Learning Platform

AITutor Hub is a modern web application that helps users learn AI and Machine Learning concepts through an interactive chatbot interface, daily quizzes, assignments, and curated video tutorials.

## Features

- 🤖 AI-powered chatbot for learning assistance
- 🔐 User authentication with email and social login
- 📚 Comprehensive AI/ML curriculum
- ✍️ Daily quizzes and assignments
- 🎥 Curated video tutorials
- 📱 Responsive design for all devices

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Firebase (optional for authentication and database)
- OpenAI API (for chatbot functionality)

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/yourusername/aitutor-hub.git
cd aitutor-hub
```

2. Set up Firebase (optional):
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Authentication and select your preferred providers (Email/Password, Google, GitHub)
   - Copy your Firebase configuration and replace it in `scripts/auth.js`

3. Set up OpenAI API (for chatbot):
   - Get your API key from [OpenAI](https://openai.com)
   - Replace the API key in your backend configuration

4. Run the application:
   - Use a local development server (e.g., Live Server in VS Code)
   - Open `index.html` in your browser

## Project Structure

```
aitutor-hub/
├── index.html
├── login.html
├── signup.html
├── styles/
│   ├── main.css
│   └── auth.css
├── scripts/
│   ├── main.js
│   ├── auth.js
│   ├── signup.js
│   └── chatbot.js
└── README.md
```

## Setting Up Authentication

1. Replace the Firebase configuration in `scripts/auth.js`:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "your-app.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-app.appspot.com",
    messagingSenderId: "your-messaging-sender-id",
    appId: "your-app-id"
};
```

2. Enable authentication methods in Firebase Console:
   - Email/Password
   - Google
   - GitHub

## Chatbot Integration

The chatbot uses the OpenAI API to provide intelligent responses about AI/ML topics. To set up:

1. Get your OpenAI API key
2. Set up a backend server to handle API requests (to secure your API key)
3. Update the `OPENAI_API_ENDPOINT` in `scripts/chatbot.js`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- OpenAI for the chatbot API
- Firebase for authentication
- Font Awesome for icons
- The AI/ML community for educational resources

## Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)
Project Link: [https://github.com/yourusername/aitutor-hub](https://github.com/yourusername/aitutor-hub) 