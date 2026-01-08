from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = 'seedguard'

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
users_col = db['users']

count = users_col.count_documents({})

print(f"----- USER CHECK -----")
print(f"Total Users Found: {count}")

if count > 0:
    print("List of Users:")
    for user in users_col.find():
        print(f"- {user.get('email')} ({user.get('role')})")
else:
    print("Database is clean. No users found.")

print("----------------------")
