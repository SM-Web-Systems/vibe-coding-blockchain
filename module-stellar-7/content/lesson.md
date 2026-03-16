# Module 7: Stellar Security & Production Best Practices

> **Course:** Vibecode Blockchain | **Duration:** 90 minutes | **Level:** Intermediate

---

## Welcome

You've built it. Now you need to make sure it's safe, reliable, and ready for real users with real money.

This module covers the security principles and production patterns that separate amateur blockchain projects from professional-grade applications. The good news: with vibecoding, you can use Claude Code not just to build features, but to **audit and improve your own security** — describe the code and ask for a security review.

---

## Part 1: The Security Mindset

### Why Blockchain Security Is Different

In traditional web development, mistakes can be fixed:
- Wrong database entry? Roll it back.
- Bad deployment? Restore a backup.
- Compromised password? Reset it.

In blockchain:
- **Transactions are irreversible** — confirmed transactions cannot be undone
- **Funds are permanently lost** if sent to the wrong address or burned by a bug
- **Smart contracts cannot be patched** — only replaced by new deployments
- **Everything is public** — your entire transaction history is visible to anyone

### The Vibecoding Security Workflow

Claude Code is excellent for security review, not just code generation:

1. **Build** — vibecode the feature
2. **Review** — prompt: *"Review this code for security vulnerabilities. Check for: input validation issues, missing auth checks, integer overflow, improper error handling, and any patterns that could lose user funds."*
3. **Fix** — iterate on the issues found
4. **Test** — prompt: *"Write adversarial test cases for this code — inputs that would cause it to fail, panic, or lose funds."*

---

## Part 2: Key Management

### The Cardinal Rule

**NEVER store, transmit, or handle a user's secret key.**

This is the most important rule in all of Stellar development. If an attacker compromises your server and finds secret keys, every wallet they came from is drained — instantly and permanently.

### Patterns for Correct Key Handling

**For users in a dApp:** Always use Freighter. The key never leaves the browser's secure extension storage.

**For backend services (bots, payment processors):**
```bash
# .env file — NEVER commit this to git
STELLAR_SECRET_KEY=SXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

```javascript
// Access in Node.js
import { Keypair } from '@stellar/stellar-sdk';
const keypair = Keypair.fromSecret(process.env.STELLAR_SECRET_KEY);
```

Always add `.env` to your `.gitignore` — one accidental commit can expose keys to anyone who finds the repository.

### Key Separation Pattern

Don't use a single key for everything. For token operations:

| Key | Purpose | Where to store |
|-----|---------|----------------|
| Issuer | Generates new tokens | Cold storage / hardware wallet |
| Distributor | Sends tokens to users | Env var (online) |
| Hot wallet | Day-to-day ops | Env var with minimal balance |

**Vibecoding prompt:**
> "Write a Node.js configuration module that loads Stellar credentials from environment variables. Validate the secret key format before use, throw an informative error if missing, and ensure .env is in .gitignore."

---

## Part 3: Input Validation

### Validate Before You Build

Every piece of user input that becomes a blockchain transaction must be validated **before** building the transaction. A bad transaction costs fees and may cause permanent errors.

```javascript
// Stellar address validation
import { StrKey } from '@stellar/stellar-sdk';

function isValidStellarAddress(address) {
  try {
    StrKey.decodeEd25519PublicKey(address);
    return true;
  } catch {
    return false;
  }
}

// Amount validation — max 7 decimal places (stroop precision)
function isValidAmount(amount) {
  const num = parseFloat(amount);
  if (isNaN(num) || num <= 0) return false;
  if (amount.includes('.') && amount.split('.')[1].length > 7) return false;
  return true;
}

// Memo validation — max 28 bytes
function isValidMemo(memo) {
  if (!memo) return true;
  return Buffer.from(memo, 'utf8').length <= 28;
}
```

**Vibecoding prompt:**
> "Write a comprehensive Stellar input validation module. Include: validateStellarAddress(), validateAmount() (positive, max 7 decimals), validateMemo() (28-byte limit), validateAssetCode() (1–12 alphanumeric). Return structured { valid: boolean, error: string } objects."

---

## Part 4: Soroban Contract Security

### Authentication — Non-Negotiable

Every function that changes state must authenticate the caller:

```rust
pub fn admin_reset(env: Env, admin: Address) {
    admin.require_auth(); // MANDATORY — panics if not signed
    // Reset logic here
}
```

`require_auth()` is not optional. If you forget it, anyone can call your function.

### Integer Overflow Protection

Stellar amounts use `i128`. Always use checked arithmetic:

```rust
// WRONG — potential silent overflow
let new_balance = current_balance + deposit_amount;

// CORRECT — panics with clear error if overflow
let new_balance = current_balance
    .checked_add(deposit_amount)
    .expect("Balance overflow");
```

### Initialisation Guard

Prevent a contract from being initialised twice (which could change the admin):

```rust
pub fn init(env: Env, admin: Address) {
    if env.storage().instance().has(&DataKey::Admin) {
        panic!("Already initialised");
    }
    env.storage().instance().set(&DataKey::Admin, &admin);
}
```

### Vibecoding Security Audit

**Prompt:**
> "Audit this Soroban contract for security vulnerabilities. Check:
> 1. Are all state-changing functions protected by require_auth()?
> 2. Is integer arithmetic using checked_add/checked_sub?
> 3. Are storage types correct — instance for config, persistent for user data?
> 4. Is there an initialisation guard preventing re-init?
> 5. Can any function be called out of expected order to cause harm?"

---

## Part 5: Transaction Safety

### Always Set Timebounds

A transaction without a timeout can be submitted at any future time — even after the conditions that made it safe have changed:

```javascript
const tx = new TransactionBuilder(account, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET
})
  .addOperation(/* ... */)
  .setTimeout(30) // 30-second window — ALWAYS include this
  .build();
```

### Simulate Before Submit (Soroban)

Never submit a Soroban transaction without simulating it first:

```javascript
const simResult = await server.simulateTransaction(tx);
if (SorobanRpc.Api.isSimulationError(simResult)) {
  throw new Error(`Simulation failed: ${simResult.error}`);
}
const preparedTx = SorobanRpc.assembleTransaction(tx, simResult).build();
```

Simulation calculates exact fees and validates the call will succeed — preventing wasted fees on failed transactions.

### User-Friendly Error Messages

Map Horizon result codes to messages users can understand:

```javascript
function handleTransactionError(error) {
  const codes = error.response?.data?.extras?.result_codes;
  if (codes?.transaction === 'tx_insufficient_balance') {
    return 'Insufficient XLM balance. You need at least 1 XLM for transaction fees.';
  }
  if (codes?.operations?.includes('op_no_destination')) {
    return 'Recipient account does not exist on the Stellar network.';
  }
  if (codes?.operations?.includes('op_no_trust')) {
    return 'Recipient has not set up a trustline for this asset.';
  }
  return 'Transaction failed. Please try again.';
}
```

**Vibecoding prompt:**
> "Write a complete Stellar transaction error handler covering: tx_insufficient_balance, tx_bad_seq, op_no_destination, op_no_trust, op_line_full, op_under_dest_min, and Soroban contract errors. Return user-friendly messages and technical codes."

---

## Part 6: Testnet vs Mainnet

### Testnet-First Is Non-Negotiable

| Testnet | Mainnet |
|---------|---------|
| Free XLM via Friendbot | Real XLM = real money |
| Mistakes cost nothing | Mistakes can be permanent and costly |
| Fast, safe iteration | Same speed, real stakes |
| Resets periodically | Permanent history |

**Pre-Mainnet Checklist:**
- [ ] All features tested with valid and invalid inputs
- [ ] All error paths tested
- [ ] Soroban contracts audited with Claude Code security review
- [ ] No secret keys in code or git history
- [ ] Network indicator visible in UI
- [ ] Rate limiting on automated processes
- [ ] Monitoring configured

**Vibecoding prompt:**
> "Write a Stellar network configuration module that switches between testnet and mainnet via a NETWORK environment variable. Include: validation that warns if switching to mainnet, Friendbot integration for testnet only, correct Horizon and Soroban RPC URLs for each network."

---

## Part 7: Monitoring Your Application

### Real-Time Account Monitoring

Use Horizon SSE to watch critical addresses:

**Vibecoding prompt:**
> "Write a Node.js monitoring service that uses Stellar Horizon SSE streaming to: watch a list of addresses for incoming payments, log all transactions to console with timestamp/from/to/amount, send an alert (console.error) if a payment exceeds a configurable threshold, and reconnect automatically if the stream disconnects."

### Stellar Expert for Transparency

Always link to Stellar Expert in your dApp — it gives users a full audit trail of their account:

```javascript
const explorerUrl = network === 'mainnet'
  ? `https://stellar.expert/explorer/public/account/${publicKey}`
  : `https://stellar.expert/explorer/testnet/account/${publicKey}`;
```

This builds user trust — they can verify every transaction independently.

---

## Part 8: Complete Security Checklist

### For Every Stellar Application

| Area | Check |
|------|-------|
| **Keys** | Secret keys only in environment variables |
| **Keys** | Never in git history, config files, or client-side code |
| **Keys** | Separate issuer, distributor, and hot wallet keys |
| **Keys** | Users sign via Freighter — never via secret key input |
| **Inputs** | Addresses validated with StrKey.decodeEd25519PublicKey |
| **Inputs** | Amounts validated (positive, max 7 decimal places) |
| **Inputs** | Memos validated (max 28 bytes) |
| **Transactions** | Always setTimeout() set |
| **Transactions** | Error handling for all common result codes |
| **Soroban** | require_auth() on every state-changing function |
| **Soroban** | checked_add/checked_sub for all arithmetic |
| **Soroban** | Init guard prevents re-initialisation |
| **Soroban** | simulateTransaction() before every submit |
| **Network** | Tested on testnet first |
| **Network** | Clear network indicator in UI |
| **Monitoring** | SSE stream watching critical addresses |

---

## Module Summary

| Principle | Rule |
|-----------|------|
| Key management | Never handle secret keys — Freighter for users, env vars for services |
| Input validation | Validate every user input before building transactions |
| Soroban auth | require_auth() on every state-changing function — no exceptions |
| Integer safety | checked_add / checked_sub — prevent silent overflow |
| Transaction safety | setTimeout() always set; simulate Soroban calls first |
| Testing | Testnet first; adversarial test cases |
| Monitoring | SSE streaming for real-time account surveillance |

---

## Glossary for Module 7

| Term | Definition |
|------|-----------|
| Secret key | The private Stellar key — never expose to dApps or servers |
| StrKey | Stellar's key encoding library — use to validate addresses |
| Stroop | Smallest Stellar unit (1 XLM = 10,000,000 stroops) |
| require_auth() | Soroban authentication check — panics if caller didn't sign |
| Timebound | Transaction expiry window — prevents delayed replay |
| Friendbot | Testnet faucet that funds new accounts with test XLM |
| Cold storage | Offline key storage for high-value keys |
| Result codes | Horizon error codes explaining why a transaction failed |
| Simulation | Soroban dry-run to calculate fees and validate before submitting |
| SSE monitoring | Real-time account watching via Server-Sent Events |

---

## What's Next

**Module 8** is the capstone project — you'll build a complete remittance application from scratch, using everything from this course: Stellar accounts, custom assets, DEX path payments, a Soroban escrow contract, Freighter wallet integration, and production security practices. All vibecoded.
