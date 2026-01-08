from flask import Blueprint, request, jsonify
from models.db import users_collection, logs_collection
from bson import ObjectId

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/manufacturers', methods=['GET'])
def get_manufacturers():
    manufacturers = list(users_collection.find({"role": "manufacturer"}))
    for m in manufacturers:
        m['_id'] = str(m['_id'])
        if 'password' in m: del m['password']
    return jsonify(manufacturers), 200

@admin_bp.route('/approve-manufacturer', methods=['POST'])
def approve_manufacturer():
    data = request.json
    manufacturer_id = data.get('id')
    approve = data.get('approve', True)

    result = users_collection.update_one(
        {"_id": ObjectId(manufacturer_id), "role": "manufacturer"},
        {"$set": {"is_approved": approve}}
    )

    if result.modified_count == 0:
        return jsonify({"message": "Manufacturer not found or already in that state"}), 404

    status = "approved" if approve else "rejected"
    return jsonify({"message": f"Manufacturer {status} successfully"}), 200

@admin_bp.route('/logs', methods=['GET'])
def get_logs():
    logs = list(logs_collection.find().sort("timestamp", -1))
    
    # Enrich logs with Manufacturer Info
    for l in logs:
        l['_id'] = str(l['_id'])
        
        # Default values
        l['manufacturer_name'] = "Unknown / Attacker"
        l['manufacturer_email'] = "N/A"
        
        # Lookup seed to find manufacturer email
        # Note: Optimization would be to use aggregation pipeline, but loop is fine for demo
        from models.db import seeds_collection # Import here to avoid circular if any
        seed_rec = seeds_collection.find_one({"uid": l['uid']})
        
        if seed_rec:
            email = seed_rec.get('manufacturer_email')
            l['manufacturer_email'] = email
            
            # Lookup user to find manufacturer name
            user_rec = users_collection.find_one({"email": email})
            if user_rec:
                l['manufacturer_name'] = user_rec.get('name', 'Unknown')
            else:
                l['manufacturer_name'] = email # Fallback
                
    return jsonify(logs), 200
