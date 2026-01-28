from web3 import Web3
import os
from dotenv import load_dotenv

load_dotenv()

# Test blockchain connection
blockchain_url = os.getenv('BLOCKCHAIN_URL', 'http://127.0.0.1:7545')
contract_address = os.getenv('CONTRACT_ADDRESS')

print(f"Blockchain URL: {blockchain_url}")
print(f"Contract Address: {contract_address}")

w3 = Web3(Web3.HTTPProvider(blockchain_url))

print(f"\nConnection Status: {w3.is_connected()}")

if w3.is_connected():
    print(f"Chain ID: {w3.eth.chain_id}")
    print(f"Block Number: {w3.eth.block_number}")
    print(f"Available Accounts: {len(w3.eth.accounts)}")
    
    if contract_address:
        # Check if contract exists at address
        code = w3.eth.get_code(contract_address)
        print(f"\nContract Code Length: {len(code)} bytes")
        if len(code) > 2:  # More than '0x'
            print("✅ Contract is deployed!")
        else:
            print("❌ No contract found at this address!")
    else:
        print("\n❌ CONTRACT_ADDRESS not set in .env")
