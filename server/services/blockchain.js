import crypto from 'crypto';

/**
 * Generate a blockchain-style hash for complaint immutability
 * Uses SHA-256 to create a unique, tamper-proof hash
 */
export function generateBlockchainHash(complaint, previousHash = '0') {
  const data = {
    timestamp: new Date().toISOString(),
    referenceNo: complaint.referenceNo,
    title: complaint.title,
    description: complaint.description,
    ministry: complaint.ministry,
    previousHash
  };
  
  const dataString = JSON.stringify(data);
  return crypto.createHash('sha256').update(dataString).digest('hex');
}

/**
 * Verify a complaint's blockchain hash
 */
export function verifyHash(complaint, previousHash = '0') {
  const regeneratedHash = generateBlockchainHash(complaint, previousHash);
  return regeneratedHash === complaint.blockchainHash;
}
