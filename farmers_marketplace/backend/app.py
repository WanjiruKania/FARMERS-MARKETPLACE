import os, requests
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

DB_CONFIG = dict(
    host=os.getenv("DB_HOST","localhost"),
    user=os.getenv("DB_USER","root"),
    password=os.getenv("DB_PASSWORD",""),
    database=os.getenv("DB_NAME","farmers_marketplace")
)

PAYSTACK_PUBLIC_KEY = os.getenv("PAYSTACK_PUBLIC_KEY","")
PAYSTACK_SECRET_KEY = os.getenv("PAYSTACK_SECRET_KEY","")

def get_db():
    return mysql.connector.connect(**DB_CONFIG)

@app.get('/public_key')
def public_key():
    return jsonify({"public_key": PAYSTACK_PUBLIC_KEY})

@app.post('/login')
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    db = get_db(); cur = db.cursor(dictionary=True)
    cur.execute("SELECT username, role FROM users WHERE username=%s AND password=%s", (username, password))
    user = cur.fetchone()
    cur.close(); db.close()
    if user and password == user['password']:
        session['user'] = user['username']
        return jsonify({"message":"Login successfl"})
    return jsonify({"message":"fail","message":"Invalid credentials"}), 401

@app.get('/produce')
def list_produce():
    db = get_db(); cur = db.cursor(dictionary=True)
    cur.execute("SELECT id, name, quantity, price, farmer, is_premium FROM produce ORDER BY created_at DESC")
    rows = cur.fetchall()
    cur.close(); db.close()
    return jsonify(rows)

@app.post('/produce')
def add_produce():
    data = request.get_json()
    name = data.get('name'); quantity = data.get('quantity')
    price = data.get('price'); farmer = data.get('farmer')
    if not all([name, quantity, price, farmer]):
        return jsonify({"status":"fail","message":"Missing fields"}), 400
    db = get_db(); cur = db.cursor()
    cur.execute("INSERT INTO produce (name, quantity, price, farmer) VALUES (%s,%s,%s,%s)", (name, quantity, price, farmer))
    db.commit()
    cur.close(); db.close()
    return jsonify({"status":"success","message":"Produce added"})

@app.post('/verify_payment')
def verify_payment():
    data = request.get_json()
    reference = data.get('reference')
    listing_id = data.get('listing_id')
    if not reference or not listing_id:
        return jsonify({"success": False, "error":"Missing reference/listing_id"}), 400

    headers = {"Authorization": f"Bearer {PAYSTACK_SECRET_KEY}"}
    r = requests.get(f"https://api.paystack.co/transaction/verify/{reference}", headers=headers, timeout=20)
    try:
        resp = r.json()
    except Exception:
        return jsonify({"success": False, "error":"Invalid Paystack response"}), 400

    if resp.get('status') and resp.get('data',{}).get('status') == 'success':
        db = get_db(); cur = db.cursor()
        cur.execute("UPDATE produce SET is_premium=TRUE WHERE id=%s", (listing_id,))
        db.commit()
        cur.close(); db.close()
        return jsonify({"success": True})
    else:
        return jsonify({"success": False, "error":"Verification failed"}), 400

if __name__ == '__main__':
    app.run(debug=True)
