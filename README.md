🌅 Ritual – Daily Todo

Ritual – Daily Todo is a full-stack daily task management application designed around time-based rituals: Morning, Afternoon, Evening, and Night.
It helps users build discipline, track daily progress, and visualize success through statistics and charts.

✨ Features

🕰️ Time-based Rituals

🌅 Morning

☀️ Afternoon

🌆 Evening

🌙 Night

✅ Add, edit, delete, and complete tasks

✏️ Inline task editing

🌙 Dark / Light mode

📊 Daily Success Dashboard

Category-wise completion

Weekly completed tasks chart

🔐 User authentication (Signup / Login)

⚡ Real-time updates

🛠️ Tech Stack
Frontend

React (Create React App)

React Router

Context API

Chart.js

CSS (Dark-mode safe)

Backend

Python

Flask

SQLite

REST API

📁 Project Structure
todo-ritual-list/
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   ├── routes/
│   │   ├── auth.py
│   │   ├── todos.py
│   └── ritual.db (ignored)
│
├── src/
│   ├── components/
│   ├── context/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── App.js
│   ├── index.js
│   └── index.css
│
├── .gitignore
├── package.json
└── README.md

🚀 Getting Started
1️⃣ Clone the Repository
git clone https://github.com/YOUR_USERNAME/ritual-daily-todo.git
cd ritual-daily-todo

2️⃣ Frontend Setup (React)
npm install
npm start


👉 Runs at: http://localhost:3000

3️⃣ Backend Setup (Flask)
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux

pip install flask flask-cors
python app.py


👉 API runs at: http://localhost:5000

📊 Dashboard Preview

Category progress bars

Weekly completed tasks chart

Dark mode compatible charts

(Add screenshots here later)

🔮 Future Enhancements

⏰ Reminder notifications

📱 Mobile responsiveness improvements

☁️ Cloud database

📈 Streak tracking

🧠 AI-based productivity insights

🧑‍💻 Author

Chethan
Information Science Student
Aspiring Full-Stack Developer & Storyteller


📸 Screenshots

## 📸 Screenshots

### 🌅 Sign up page
![Morning](images/a.png)

### ☀️ Login page
![Afternoon](images/b.png)

### 🌆 Dark mode
![Evening](images/c.png)

### 🌙 Weekly chart
![Night](images/d.png)

### 🔥 Daily Success Dashboard
![Dashboard](images/e.png)

### 🔐 light mode
![Login](images/f.png)

Future feature plans
1.in future i want to add ai chatbot for guiding people if they have get trouble during practice 
2.adding some inbuilt templates to every 4 sedules for reference
3. etc
