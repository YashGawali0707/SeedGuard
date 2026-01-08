from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = 'seedguard'

print(f"Connecting to MongoDB at {MONGO_URI}...")
client = MongoClient(MONGO_URI)
db = client[DB_NAME]

collections = ['users', 'seeds', 'logs', 'verification_reports']

print("WARNING: This will delete all data in the following collections:")
for col in collections:
    print(f"- {col}")

confirm = input("Are you sure you want to proceed? (yes/no): ")
if confirm.lower() == 'yes':
    for col in collections:
        db[col].drop()
        print(f"Dropped collection: {col}")
    print("Database cleared successfully.")
else:
    print("Operation cancelled.")
