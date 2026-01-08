from flask import Blueprint, request, jsonify
from models.db import users_collection, otp_collection
from utils.email_service import send_otp_email
import bcrypt
import random
import datetime
import jwt
import os

auth_bp = Blueprint('auth', __name__)

SECRET_KEY = os.getenv('SECRET_KEY', 'dev_secret_key')

def generate_otp():
    return str(random.randint(100000, 999999))

@auth_bp.route('/signup', methods=['POST'])
def signup():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role') # admin, manufacturer, farmer

    if not name or not email or not password or not role:
        return jsonify({"message": "All fields are required"}), 400

    if users_collection.find_one({"email": email}):
        return jsonify({"message": "User already exists"}), 400

    otp = generate_otp()
    expiry = datetime.datetime.utcnow() + datetime.timedelta(minutes=5)
    
    otp_collection.update_one(
        {"email": email},
        {"$set": {"otp": otp, "expiry": expiry, "data": data}},
        upsert=True
    )
    
    # Send OTP via email
    send_otp_email(email, otp)
    
    return jsonify({"message": "OTP sent to your email"}), 200

@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    data = request.json
    email = data.get('email')
    otp_input = data.get('otp')

    otp_record = otp_collection.find_one({"email": email})
    
    if not otp_record:
        return jsonify({"message": "OTP record not found"}), 404
    
    if otp_record['expiry'] < datetime.datetime.utcnow():
        return jsonify({"message": "OTP expired"}), 400
    
    if otp_record['otp'] != otp_input:
        return jsonify({"message": "Invalid OTP"}), 400
    
    # OTP verified, create user
    user_data = otp_record['data']
    hashed_password = bcrypt.hashpw(user_data['password'].encode('utf-8'), bcrypt.gensalt())
    
    new_user = {
        "name": user_data['name'],
        "email": user_data['email'],
        "password": hashed_password,
        "role": user_data['role'],
        "is_approved": False if user_data['role'] == 'manufacturer' else True,
        "created_at": datetime.datetime.utcnow()
    }
    
    users_collection.insert_one(new_user)
    otp_collection.delete_one({"email": email})
    
    return jsonify({"message": "Account created successfully"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = users_collection.find_one({"email": email})
    
    if not user:
        return jsonify({"message": "Invalid credentials"}), 401
    
    # Check approval status BEFORE password
    if user['role'] == 'manufacturer' and not user.get('is_approved', False):
        return jsonify({"message": "🚫 Account Pending Approval! Please wait for Admin confirmation."}), 403
    
    if not bcrypt.checkpw(password.encode('utf-8'), user['password']):
        return jsonify({"message": "Invalid credentials"}), 401
    
    token = jwt.encode({
        "user_id": str(user['_id']),
        "role": user['role'],
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }, SECRET_KEY, algorithm="HS256")
    
    return jsonify({
        "token": token,
        "role": user['role'],
        "name": user['name']
    }), 200
