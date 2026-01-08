from flask import Blueprint, request, jsonify
from models.db import seeds_collection
from blockchain.web3_interface import add_uid_to_blockchain
from utils.uid_generator import generate_uid
import hashlib
import datetime

manufacturer_bp = Blueprint('manufacturer', __name__)

@manufacturer_bp.route('/create-batch', methods=['POST'])
def create_batch():
    data = request.json
    seed_name = data.get('seed_name')
    batch_number = data.get('batch_number')
    quantity = data.get('quantity', 1)
    manufacturer_email = data.get('manufacturer_email')

    if not seed_name or not batch_number or not manufacturer_email:
        return jsonify({"message": "Missing required fields"}), 400

    generated_seeds = []
    for _ in range(int(quantity)):
        uid = generate_uid() # Use new Advanced UID Format
        seed_data = f"{uid}-{seed_name}-{batch_number}"
        data_hash = hashlib.sha256(seed_data.encode()).hexdigest()
        
        # Store on Blockchain
        tx_hash = add_uid_to_blockchain(uid, data_hash)
        
        # Log to Terminal with Hash and Transaction
        status_icon = "✅" if tx_hash else "❌"
        print(f"[{datetime.datetime.now().strftime('%H:%M:%S')}] {status_icon} UID: {uid} | Hash: {data_hash[:10]}... | Tx: {tx_hash if tx_hash else 'FAILED'}")
        
        if tx_hash:
            seed_record = {
                "uid": uid,
                "seed_name": seed_name,
                "batch_number": batch_number,
                "manufacturer_email": manufacturer_email,
                "data_hash": data_hash,
                "blockchain_tx": tx_hash,
                "status": "unused",
                "created_at": datetime.datetime.utcnow()
            }
            seeds_collection.insert_one(seed_record)
            generated_seeds.append({"uid": uid, "tx_hash": tx_hash})
        else:
            return jsonify({"message": f"Failed to store UID {uid} on blockchain"}), 500

    return jsonify({
        "message": f"Successfully generated {len(generated_seeds)} seeds",
        "seeds": generated_seeds
    }), 201

@manufacturer_bp.route('/my-seeds', methods=['GET'])
def get_my_seeds():
    email = request.args.get('email')
    if not email:
        return jsonify({"message": "Email is required"}), 400
    
    seeds = list(seeds_collection.find({"manufacturer_email": email}))
    for s in seeds:
        s['_id'] = str(s['_id'])
    return jsonify(seeds), 200
