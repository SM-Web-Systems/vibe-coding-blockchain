// Stellar Horizon testnet verification calls

const HORIZON_TESTNET = 'https://horizon-testnet.stellar.org';

export async function verifyAccount(publicKey: string): Promise<{ ok: boolean; msg: string }> {
  if (publicKey.length !== 56 || !publicKey.startsWith('G')) {
    return { ok: false, msg: 'Invalid public key — must start with G and be 56 characters.' };
  }
  try {
    const resp = await fetch(`${HORIZON_TESTNET}/accounts/${publicKey}`);
    if (!resp.ok) return { ok: false, msg: 'Account not found on Stellar testnet.' };
    const data = await resp.json() as { balances?: Array<{ asset_type: string; balance: string }> };
    const xlm = data.balances?.find(b => b.asset_type === 'native');
    return { ok: true, msg: `Account verified. Balance: ${parseFloat(xlm?.balance ?? '0').toFixed(2)} XLM` };
  } catch (e) {
    return { ok: false, msg: `Horizon error: ${(e as Error).message}` };
  }
}

export async function verifyTransaction(txHash: string): Promise<{ ok: boolean; msg: string }> {
  if (txHash.length !== 64) {
    return { ok: false, msg: 'Invalid transaction hash — must be 64 hex characters.' };
  }
  try {
    const resp = await fetch(`${HORIZON_TESTNET}/transactions/${txHash}`);
    if (!resp.ok) return { ok: false, msg: 'Transaction not found on Stellar testnet.' };
    const data = await resp.json() as { ledger: number; created_at: string };
    return { ok: true, msg: `Transaction verified. Ledger: ${data.ledger}. Time: ${new Date(data.created_at).toLocaleString()}` };
  } catch (e) {
    return { ok: false, msg: `Horizon error: ${(e as Error).message}` };
  }
}

export function verifyContractId(contractId: string): { ok: boolean; msg: string } {
  if (!contractId.startsWith('C') || contractId.length < 50) {
    return { ok: false, msg: 'Invalid contract ID — must start with C.' };
  }
  return { ok: true, msg: 'Contract ID format verified.' };
}

export function verifyUrl(url: string): { ok: boolean; msg: string } {
  if (!url.startsWith('https://') && !url.startsWith('http://')) {
    return { ok: false, msg: 'Invalid URL — must start with https://' };
  }
  return { ok: true, msg: `Deployment URL recorded: ${url}` };
}
