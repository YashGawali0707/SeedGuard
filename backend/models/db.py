from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/seedguard')
client = MongoClient(mongo_uri)
db = client.get_database('seedguard')

# Collections
users_collection = db['users']
seeds_collection = db['seeds']
otp_collection = db['otp_verifications']
logs_collection = db['uid_logs']
verification_reports_collection = db['verification_reports']
