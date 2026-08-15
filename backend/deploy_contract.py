import os
import solcx
from web3 import Web3
from dotenv import load_dotenv

# Load env variables
load_dotenv()

# Configuration
BLOCKCHAIN_URL = os.getenv('BLOCKCHAIN_URL', 'http://127.0.0.1:7545')
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONTRACT_PATH = os.path.join(BASE_DIR, "..", "blockchain", "SeedGuard.sol")


def deploy():
    # Connect to Ganache
    w3 = Web3(Web3.HTTPProvider(BLOCKCHAIN_URL))
    if not w3.is_connected():
        print("Failed to connect to blockchain. Is Ganache running?")
        return

    # Install specific solc version
    solcx.install_solc('0.8.0')
    
    # Compile contract
    compiled_sol = solcx.compile_files(
        [CONTRACT_PATH],
        output_values=['abi', 'bin'],
        solc_version='0.8.0'
    )

    # Get ABI and Bytecode
    contract_id, contract_interface = compiled_sol.popitem()
    abi = contract_interface['abi']
    bytecode = contract_interface['bin']

    # Deploy
    SeedGuard = w3.eth.contract(abi=abi, bytecode=bytecode)
    
    # Use the first account in Ganache to deploy
    account = w3.eth.accounts[0]
    
    print(f"Deploying contract from {account}...")
    
    # Send transaction
    tx_hash = SeedGuard.constructor().transact({'from': account})
    
    # Wait for transaction receipt
    tx_receipt = w3.eth.wait_for_transaction_receipt(tx_hash)
    
    contract_address = tx_receipt.contractAddress
    print(f"Contract deployed at: {contract_address}")
    
    # Update .env file
    env_path = r"C:\Users\gawal\OneDrive\Desktop\seedguard project\SeedGuard\backend\.env"
    with open(env_path, 'r') as f:
        lines = f.readlines()
    
    found = False
    with open(env_path, 'w') as f:
        for line in lines:
            if line.startswith('CONTRACT_ADDRESS='):
                f.write(f'CONTRACT_ADDRESS={contract_address}\n')
                found = True
            else:
                f.write(line)
        if not found:
            f.write(f'\nCONTRACT_ADDRESS={contract_address}\n')
            
    print("Updated .env with new contract address.")
    
    # Save ABI to a file for backend use (redundant but good practice)
    abi_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'SeedGuard_ABI.json')
    with open(abi_path, 'w') as f:
        json.dump(abi, f)
    print(f"ABI saved to {abi_path}")

if __name__ == "__main__":
    import json
    deploy()
