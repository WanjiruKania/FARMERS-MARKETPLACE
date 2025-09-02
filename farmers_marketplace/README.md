# 🌾 Farmers Marketplace

A simple web application that connects **local farmers**, **consumers**, and **processing factories**.  
Farmers post their produce, buyers browse and contact, and listings can be **upgraded to Premium** via **Paystack** (test mode).  
Built for SDGs **2 (Zero Hunger)**, using **HTML, CSS, JavaScript, Python (Flask), MySQL** — no ML.

---

## ✨ Features
- 👩‍🌾 Farmer & 🛒 Buyer login (simple demo).
- 📦 Post & browse produce (name, quantity, price).
- ⭐ Premium listings (highlighted in green) via **Paystack**.
- 🎨 Earthy theme: cream background, brown text, green accents for buttons/links.
- 🗄️ MySQL storage.
- 🚀 Runs **locally** and deploys **online** (Procfile + Gunicorn).

---

## 🛠 Tech Stack
**Frontend:** HTML, CSS, JavaScript  
**Backend:** Python (Flask)  
**Database:** MySQL  
**Payments:** Paystack (test mode)  
**Deployment:** Gunicorn + Procfile (Heroku/Render compatible)

---

## 📂 Folder Structure
```
farmers_marketplace/
│
├── backend/
│   ├── app.py              # Flask API + Paystack verify
│   ├── schema.sql          # MySQL tables + dummy data
│   ├── requirements.txt    # flask, mysql-connector-python, python-dotenv, requests, flask-cors, gunicorn
│   ├── Procfile            # web: gunicorn app:app
│   └── .env.example        # Copy to .env and fill values
│
└── frontend/
    ├── index.html          # One-page app
    ├── style.css           # Cream/brown/green theme
    └── script.js           # Calls Flask API + Paystack popup
```

---

## ⚙️ Setup (Local, VS Code)

1) **Create DB & load schema**
```bash
# start MySQL then run:
mysql -u root -p < backend/schema.sql
```

2) **Backend**
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
# source venv/bin/activate

pip install -r requirements.txt

# copy environment example to .env and edit values
cp .env.example .env   # Windows: copy .env.example .env

# start server
python app.py
# Flask runs at http://127.0.0.1:5000
```

3) **Frontend (VS Code)**
- Open `frontend/index.html` directly in your browser **or**
- Use VS Code **Live Server** extension (recommended) to serve at `http://127.0.0.1:5500` (or similar).
- The frontend calls the backend at `http://127.0.0.1:5000` (CORS enabled).

> Demo logins: `farmer1/farmerpass`, `buyer1/buyerpass`

---

## 🌐 Deploy Online (Generic)
- Push to GitHub.
- Create a Heroku/Render web service.
- Add environment variables from `.env`.
- Ensure your MySQL is reachable (e.g., ClearDB, Railway MySQL, PlanetScale).
- Start with the included `Procfile` (`web: gunicorn app:app`).

---

## 🔑 Environment (.env)
Copy `backend/.env.example` to `backend/.env` and fill in:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=farmers_marketplace

PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx
```

---

## 💳 Paystack (Test Mode)
- Click **“Upgrade to Premium”** on any listing.
- Paystack checkout opens (test key).
- On success, backend verifies the transaction and marks the listing as **premium** (green highlight).
- Replace with real keys later to go live.

---

## 🧪 Dummy Data
- **Farmer**: `farmer1 / farmerpass`
- **Buyer**:  `buyer1 / buyerpass`
- **Produce**: Maize (20kg, $25), Potatoes (50kg, $40)

---

## 📌 Notes
- This is a hackathon demo app; security and validations are simplified.
- No ML used; only **HTML/CSS/JS + Python + MySQL + Paystack API** as required.
