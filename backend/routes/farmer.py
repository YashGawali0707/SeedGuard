from flask import Blueprint, request, jsonify
from models.db import seeds_collection, logs_collection, verification_reports_collection
from blockchain.web3_interface import check_uid_on_blockchain, mark_uid_as_used_on_blockchain
from utils.uid_generator import validate_uid
import hashlib
import datetime
import uuid

farmer_bp = Blueprint('farmer', __name__)

@farmer_bp.route('/verify-uid', methods=['POST'])
def verify_uid():
    data = request.json
    uid = data.get('uid')
    farmer_email = data.get('email', 'anonymous@farmer.com')

    if not uid:
        return jsonify({"message": "UID is required"}), 400

    # Initialize Verification Steps
    result = "FAKE"
    reason = "Unknown"
    seed_details = None
    status_code = 200 # Always return 200 for logic, 404/400 for errors

    # 1. Syntax & Checksum Validation
    is_valid_format, format_reason = validate_uid(uid)

    # Granular Metrics for Admin Dashboard
    metrics = {
        "pattern_valid": is_valid_format,
        "checksum_valid": is_valid_format, # Validate_uid checks both together
        "blockchain_found": False,
        "hash_valid": False,
        "usage_status": "Unknown"
    }

    if is_valid_format:
        # 2. Blockchain Verification
        blockchain_data = check_uid_on_blockchain(uid)
        
        if not blockchain_data or not blockchain_data['exists']:
            metrics["blockchain_found"] = False
            result = "FAKE"
            reason = "Not registered on Ethereum Blockchain"
        else:
            metrics["blockchain_found"] = True
            metrics["usage_status"] = "Used" if blockchain_data['is_used'] else "Unused"
            
            # 3. Hash Integrity Check
            stored_hash = blockchain_data['data_hash']
            local_record = seeds_collection.find_one({"uid": uid})
            
            integrity_pass = False
            if local_record:
                # Reconstruct hash
                seed_data = f"{uid}-{local_record['seed_name']}-{local_record['batch_number']}"
                calculated_hash = hashlib.sha256(seed_data.encode()).hexdigest()
                
                if calculated_hash == stored_hash:
                    integrity_pass = True
                    seed_details = local_record
                    seed_details['_id'] = str(seed_details['_id'])
                else:
                    integrity_pass = False
            else:
                # Record missing locally but exists on blockchain
                integrity_pass = True # Trust blockchain? Or Fail? Let's Fail for safety in this demo.
                # Actually, if we lose local DB, blockchain is truth. But we need seed details.
                # Let's mark as "Data Missing" but Valid UID.
                # For strict "Fake" detection, if data tampered in DB, hash won't match.
                reason = "Verified on Chain, but Local Data Missing/Tampered"

            metrics["hash_valid"] = integrity_pass

            if not integrity_pass and local_record:
                 result = "FAKE"
                 reason = "Data Integrity Mismatch (Hash Tampering)"
            elif blockchain_data['is_used']:
                result = "DUPLICATE"
                reason = "UID already used/verified previously"
                # Even if duplicate, we show details
                if integrity_pass:
                     result = "DUPLICATE"
            else:
                # 4. Success - Mark as Used
                # Only mark if integrity passed
                if integrity_pass:
                    mark_success = mark_uid_as_used_on_blockchain(uid)
                    if mark_success:
                        result = "ORIGINAL"
                        reason = "Verified Successfully"
                        metrics["usage_status"] = "Used (Now)"
                        seeds_collection.update_one({"uid": uid}, {"$set": {"status": "used"}})
                    else:
                        result = "FAKE" # Or Error?
                        reason = "Blockchain Update Failed"

    # 5. Log the Attempt
    blockchain_hash_preview = "N/A"
    if 'blockchain_data' in locals() and blockchain_data and 'data_hash' in blockchain_data:
         blockchain_hash_preview = blockchain_data['data_hash'][:10] + "..."

    print(f"[{datetime.datetime.now().strftime('%H:%M:%S')}] 🔍 VERIFICATION: {uid} | Result: {result} | Reason: {reason} | ChainHash: {blockchain_hash_preview}")
    log_entry = {
        "uid": uid,
        "farmer_email": farmer_email,
        "result": result,
        "reason": reason,
        "metrics": metrics,
        "timestamp": datetime.datetime.utcnow()
    }
    logs_collection.insert_one(log_entry)

    # 6. Generate Verification Report
    verification_date = datetime.datetime.utcnow()
    expiry_date = verification_date + datetime.timedelta(days=365)
    
    report = {
        "report_id": str(uuid.uuid4()),
        "uid": uid,
        "seed_name": seed_details.get('seed_name', 'Unknown') if seed_details else "N/A",
        "batch_number": seed_details.get('batch_number', 'Unknown') if seed_details else "N/A",
        "manufacturer_email": seed_details.get('manufacturer_email', 'Unknown') if seed_details else "N/A",
        "manufacturing_date": seed_details.get('created_at', 'Unknown') if seed_details else "N/A",
        "verification_result": result, # REAL, FAKE, DUPLICATE
        "verification_date": verification_date,
        "expiry_date": expiry_date,
        "is_active": True
    }
    
    verification_reports_collection.insert_one(report)
    report['_id'] = str(report['_id'])

    return jsonify({
        "result": result,
        "reason": reason,
        "seed_details": seed_details,
        "report": report
    }), status_code

@farmer_bp.route('/report-fake', methods=['POST'])
def report_fake():
    data = request.json
    uid = data.get('uid')
    email = data.get('email')
    description = data.get('description')

    report = {
        "uid": uid,
        "email": email,
        "description": description,
        "type": "FAKE_REPORT",
        "timestamp": datetime.datetime.utcnow()
    }
    logs_collection.insert_one(report)
    return jsonify({"message": "Report submitted successfully"}), 201
