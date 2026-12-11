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
## ☁️ AWS Deployment & Cloud Architecture

This application was deployed and tested on **Amazon Web Services (AWS)** using a modular cloud setup:

- **Compute (Amazon EC2):** Hosted the application server on an Ubuntu Linux EC2 (`t2.micro`) instance configured with Node.js/runtime dependencies, environment variables, and **Nginx** as a reverse proxy.
- **Networking & Security (VPC & Security Groups):** Configured inbound/outbound Security Group rules allowing HTTP (Port 80) and HTTPS (Port 443) traffic while restricting SSH (Port 22) access to authorized IP addresses.
- **Identity & Access Management (AWS IAM):** Created least-privilege IAM roles and policies for secure service interactions without hardcoding AWS credentials in the codebase.
- **Storage & Monitoring (Amazon S3 & CloudWatch):** Configured an S3 bucket for static assets/logs and monitored instance health and request metrics via CloudWatch.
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
