from web3 import Web3
import os
import json
from dotenv import load_dotenv

load_dotenv()

blockchain_url = os.getenv('BLOCKCHAIN_URL', 'http://127.0.0.1:7545')
contract_address = os.getenv('CONTRACT_ADDRESS')

w3 = Web3(Web3.HTTPProvider(blockchain_url))

# ABI would normally be loaded from a compiled JSON file
# For demo purposes, I'll define the required ABI parts
ABI = [
	{
		"anonymous": False,
		"inputs": [
			{
				"indexed": False,
				"internalType": "string",
				"name": "uid",
				"type": "string"
			},
			{
				"indexed": False,
				"internalType": "string",
				"name": "dataHash",
				"type": "string"
			}
		],
		"name": "UIDAdded",
		"type": "event"
	},
	{
		"anonymous": False,
		"inputs": [
			{
				"indexed": False,
				"internalType": "string",
				"name": "uid",
				"type": "string"
			}
		],
		"name": "UIDMarkedUsed",
		"type": "event"
	},
	{
		"anonymous": False,
		"inputs": [
			{
				"indexed": False,
				"internalType": "string",
				"name": "uid",
				"type": "string"
			},
			{
				"indexed": False,
				"internalType": "bool",
				"name": "isUsed",
				"type": "bool"
			}
		],
		"name": "UIDVerified",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_uid",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_dataHash",
				"type": "string"
			}
		],
		"name": "addUID",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_uid",
				"type": "string"
			}
		],
		"name": "markUIDUsed",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_uid",
				"type": "string"
			}
		],
		"name": "verifyUID",
		"outputs": [
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			},
			{
				"internalType": "string",
				"name": "dataHash",
				"type": "string"
			},
			{
				"internalType": "bool",
				"name": "isUsed",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

def get_contract():
    if not contract_address:
        print("Warning: CONTRACT_ADDRESS not set in .env")
        return None
    return w3.eth.contract(address=contract_address, abi=ABI)

def add_uid_to_blockchain(uid, data_hash):
    contract = get_contract()
    if not contract: return False
    
    try:
        # Using the first account from Ganache for simplicity
        account = w3.eth.accounts[0]
        tx_hash = contract.functions.addUID(uid, data_hash).transact({'from': account})
        w3.eth.wait_for_transaction_receipt(tx_hash)
        return tx_hash.hex()
    except Exception as e:
        print(f"Blockchain Error adding UID: {e}")
        return False

def check_uid_on_blockchain(uid):
    contract = get_contract()
    if not contract: return None
    
    try:
        exists, data_hash, is_used = contract.functions.verifyUID(uid).call()
        return {"exists": exists, "data_hash": data_hash, "is_used": is_used}
    except Exception as e:
        print(f"Blockchain Error checking UID: {e}")
        return None

def mark_uid_as_used_on_blockchain(uid):
    contract = get_contract()
    if not contract: return False
    
    try:
        account = w3.eth.accounts[0]
        tx_hash = contract.functions.markUIDUsed(uid).transact({'from': account})
        w3.eth.wait_for_transaction_receipt(tx_hash)
        return True
    except Exception as e:
        print(f"Blockchain Error marking UID as used: {e}")
        return False
