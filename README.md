# Arcade Hub - Multi-Game Web Application

A premium, smooth, and bug-free web application where you can play multiple classic games from one dashboard.

## 🚀 Features
- **Snake Master**: Classic snake game with high score tracking.
- **Tic-Tac-Toe**: Play against a smart computer opponent.
- **Rock Paper Scissors**: Interactive UI with score tracking.
- **Memory Match**: Card matching game to test your memory.
- **Premium Design**: Dark theme with glassmorphism and smooth animations.
- **Responsive**: Works on desktop and mobile browsers.

## 🛠️ Technology Stack
- **Backend**: Python (Flask)
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Icons**: FontAwesome 6

## 🏃 How to Run

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

3. **Access the Dashboard**:
   Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your web browser.

## 📁 Project Structure
- `app.py`: Flask backend and routing.
- `vercel.json`: Configuration for Vercel deployment.
- `static/css/style.css`: Global styles and design system.
- `static/js/`: Logic for individual games.
- `templates/`: HTML templates for the dashboard and games.

## 🌐 Deployment (Vercel)

This project is configured for easy deployment on [Vercel](https://vercel.com):

1. **Push to GitHub**: Upload your project to a GitHub repository.
2. **Connect to Vercel**:
   - Go to the Vercel Dashboard.
   - Click "Add New" -> "Project".
   - Import your GitHub repository.
3. **Deploy**: Vercel will automatically detect `vercel.json` and `requirements.txt` and deploy your app.
