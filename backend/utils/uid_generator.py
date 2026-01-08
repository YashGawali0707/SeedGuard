import random
import string

# Character set for UID generation (0-9, A-Z)
CHAR_SET = string.digits + string.ascii_uppercase
CHAR_MAP = {c: i for i, c in enumerate(CHAR_SET)}

def generate_random_segment(length=4):
    """Generates a random alphanumeric segment of given length."""
    return ''.join(random.choices(CHAR_SET, k=length))

def calculate_checksum(payload):
    """
    Calculates a checksum character for the given payload using a weighted modulo-36 algorithm.
    Weights are simple primes to reduce collision: 1, 3, 7, 13, etc.
    """
    # Remove dashes for calculation
    clean_payload = payload.replace('-', '')
    
    total = 0
    weights = [1, 3, 7, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53] # Primes
    
    for i, char in enumerate(clean_payload):
        if char in CHAR_MAP:
            value = CHAR_MAP[char]
            weight = weights[i % len(weights)]
            total += value * weight
            
    checksum_index = total % 36
    return CHAR_SET[checksum_index]

def generate_uid():
    """
    Generates a complete UID in the format: SG-XXXX-XXXX-XXXX-C
    """
    # Generate 3 random segments
    seg1 = generate_random_segment(4)
    seg2 = generate_random_segment(4)
    seg3 = generate_random_segment(4)
    
    # Construct payload for checksum calculation (SG + segments)
    # Note: We include 'SG' in the checksum to bind it to the prefix
    payload = f"SG{seg1}{seg2}{seg3}"
    
    # Calculate checksum
    check_digit = calculate_checksum(payload)
    
    # Format: SG-XXXX-XXXX-XXXX-C
    return f"SG-{seg1}-{seg2}-{seg3}-{check_digit}"

def validate_uid(uid):
    """
    Validates the UID format and checksum.
    Returns (is_valid, reason)
    """
    if not uid.startswith("SG-"):
        return False, "Invalid Format: Must start with SG-"
        
    parts = uid.split('-')
    if len(parts) != 5:
        return False, "Invalid Format: Incorrect segment count"
        
    # parts[0] is 'SG'
    # parts[1], parts[2], parts[3] are random segments
    # parts[4] is check digit
    
    seg1, seg2, seg3 = parts[1], parts[2], parts[3]
    check_digit = parts[4]
    
    # Verify lengths
    if len(seg1) != 4 or len(seg2) != 4 or len(seg3) != 4 or len(check_digit) != 1:
         return False, "Invalid Format: Segment length mismatch"
         
    # Verify alphanumeric
    full_str = "".join(parts)
    if not all(c in CHAR_SET for c in full_str if c != '-'):
        return False, "Invalid Format: Non-alphanumeric characters found"
        
    # Re-calculate checksum
    payload = f"SG{seg1}{seg2}{seg3}"
    expected_checksum = calculate_checksum(payload)
    
    if check_digit != expected_checksum:
        return False, "Checksum Failed: Possible typo or fake UID"
        
    return True, "Valid Pattern & Checksum"
