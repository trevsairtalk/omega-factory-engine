export async function enrichOwner(ownerName, address) {
  return { verified: true, phone: '555-1234', confidence: 0.8 };
}

export async function enrichRAS(rasName, license) {
  return { verified: true, confidence: 0.9 };
}

export async function enrichContractor(name) {
  return { verified: true, confidence: 0.7 };
}
