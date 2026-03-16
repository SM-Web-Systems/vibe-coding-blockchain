# Vibecode Blockchain: Module 7 — Stellar Security & Production Best Practices

## Course Context
Module 7 of the "Vibecode Blockchain" course. Students have now built payments, tokens, DEX interactions, Soroban contracts, and a full-stack dApp. This final module covers how to go from working code to production-ready, secure applications. It covers common attack vectors, security patterns, key management, monitoring, and the vibecoding security mindset — using Claude Code to audit and improve your own code.

---

## Part 1: The Security Mindset for dApp Developers

### Why Security Is Different in Blockchain

In traditional web development, mistakes can be rolled back — you can patch a database, restore a backup, reset a password. In blockchain:
- **Transactions are irreversible** — once submitted and confirmed, they cannot be undone
- **Funds are permanently lost** if sent to a wrong address or burned by a bug
- **Smart contracts cannot be patched** once deployed (only replaced with new versions)
- **Public keys are public** — anyone can watch your address and see your entire history

This makes security a first-class concern, not an afterthought.

### The Vibecoding Security Mindset

Claude Code is excellent for generating working code fast. It is also excellent for security review. The workflow:

1. **Build** — vibecode the feature
2. **Review** — ask Claude Code: "Review this code for security vulnerabilities. Check for: input validation issues, missing auth checks, integer overflow, improper error handling, and any patterns that could lose user funds."
3. **Fix** — iterate on the issues found
4. **Test** — ask Claude Code to write adversarial test cases

---

## Part 2: Key Management

### The Cardinal Rule

**NEVER store, transmit, or handle a user's secret key.**

This is the most important rule in all of Stellar development. Violating it means any attacker who compromises your server, database, or frontend can drain every user's wallet.

### Correct Key Handling Patterns

**For users:** Always use Freighter (or another wallet extension). The key never leaves the browser's secure storage.

**For backend services (automated bots, payment processors):** Use environment variables, never hardcode keys.

```bash
# .env file (NEVER commit to git)
STELLAR_SECRET_KEY=SXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

```javascript
// Access in Node.js
const keypair = Keypair.fromSecret(process.env.STELLAR_SECRET_KEY);
```

**Vibecoding prompt for key management:**
> "Write a Node.js configuration module that loads Stellar credentials from environment variables. It should: validate the secret key format before use, throw an informative error if the key is missing, return both the keypair and the derived public key. Include a check that the .env file is not committed to git (.gitignore)."

### Separation of Concerns: Issuer vs Distributor

Never use a single key for everything. For token operations:
- **Issuer key**: Generates new tokens. Store offline (hardware wallet or cold storage) — use only when minting.
- **Distributor key**: Manages distribution. Can be online but monitor closely.
- **Hot wallet**: Day-to-day operations with minimal balance.

---

## Part 3: Input Validation

### Validate Before Sending

Every piece of user input that becomes a blockchain transaction must be validated before building the transaction.

**Stellar address validation:**
```javascript
// Check: starts with G, exactly 56 characters, valid base32
function isValidStellarAddress(address) {
  try {
    StrKey.decodeEd25519PublicKey(address);
    return true;
  } catch {
    return false;
  }
}
```

**Amount validation:**
```javascript
function isValidAmount(amount) {
  const num = parseFloat(amount);
  if (isNaN(num) || num <= 0) return false;
  // Stellar amounts have max 7 decimal places (stroops)
  if (amount.includes('.') && amount.split('.')[1].length > 7) return false;
  return true;
}
```

**Memo validation:**
```javascript
function isValidMemo(memo) {
  if (!memo) return true; // optional
  const bytes = Buffer.from(memo, 'utf8');
  return bytes.length <= 28; // Stellar max
}
```

**Vibecoding prompt:**
> "Write a comprehensive input validation module for Stellar transactions. Include: validateStellarAddress() using StrKey.decodeEd25519PublicKey, validateAmount() checking for positive numbers with max 7 decimals, validateMemo() checking 28-byte limit, validateAssetCode() for custom tokens (1-12 alphanumeric). Return clear error messages for each validation failure."

---

## Part 4: Soroban Contract Security

### Authentication — Every Mutation Needs It

Every function that changes state must authenticate the caller. No exceptions.

```rust
pub fn admin_function(env: Env, admin: Address, value: u32) {
    admin.require_auth(); // MANDATORY — panics if not signed by admin
    // ... rest of function
}
```

**Vibecoding security audit prompt:**
> "Audit this Soroban contract for security issues. Specifically check: (1) Are all state-changing functions authenticated with require_auth()? (2) Is integer arithmetic using checked operations to prevent overflow? (3) Are storage types appropriate — instance for config, persistent for user data? (4) Is there any way to bypass the admin check? (5) Are there any functions that could be called in unexpected order?"

### Integer Overflow

Stellar uses `i128` for token amounts. Always use checked arithmetic:

```rust
// WRONG — can overflow silently in some contexts
let new_balance = current + amount;

// CORRECT — panics with clear error if overflow occurs
let new_balance = current.checked_add(amount)
    .expect("Balance overflow");
```

### Initialisation Guards

Prevent contracts from being initialised twice:

```rust
pub fn init(env: Env, admin: Address) {
    // Prevent re-initialisation
    if env.storage().instance().has(&DataKey::Admin) {
        panic!("Contract already initialised");
    }
    env.storage().instance().set(&DataKey::Admin, &admin);
}
```

### Immutable Admin Pattern

Once set, the admin address should not be changeable (for maximum security):

```rust
// Set once at init — no setter function
pub fn set_admin(env: Env, admin: Address) {
    // Only callable if admin not yet set
    if env.storage().instance().has(&DataKey::Admin) {
        panic!("Admin already set");
    }
    env.storage().instance().set(&DataKey::Admin, &admin);
}
```

---

## Part 5: Transaction Safety

### Always Set Timebounds

A transaction without a timeout can be replayed or submitted later if it fails to go through immediately:

```javascript
const tx = new TransactionBuilder(account, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET
})
  .addOperation(/* ... */)
  .setTimeout(30) // MANDATORY — 30 second window
  .build();
```

### Simulate Before Submit (Soroban)

For Soroban transactions, always simulate first to get exact fees and validate the call:

```javascript
const simResult = await server.simulateTransaction(tx);
if (SorobanRpc.Api.isSimulationError(simResult)) {
  throw new Error(`Simulation failed: ${simResult.error}`);
}
const preparedTx = SorobanRpc.assembleTransaction(tx, simResult).build();
```

### Handle Submission Errors Gracefully

```javascript
try {
  const result = await horizonServer.submitTransaction(signedTx);
  return result.hash;
} catch (error) {
  if (error.response?.data?.extras?.result_codes) {
    const codes = error.response.data.extras.result_codes;
    // Map codes to user-friendly messages
    if (codes.transaction === 'tx_insufficient_balance') {
      throw new Error('Insufficient XLM balance. You need at least 1 XLM for fees.');
    }
    if (codes.operations?.includes('op_no_destination')) {
      throw new Error('Recipient account does not exist on Stellar.');
    }
  }
  throw error;
}
```

**Vibecoding prompt:**
> "Write a robust Stellar transaction error handler that maps all common Horizon result codes to user-friendly messages. Include handlers for: tx_insufficient_balance, tx_bad_seq, op_no_destination, op_no_trust, op_line_full, op_under_dest_min. Return structured error objects with a userMessage and technicalCode."

---

## Part 6: Testnet vs Mainnet

### The Testnet-First Workflow

**RULE: Never deploy to mainnet until you have tested extensively on testnet.**

| Testnet | Mainnet |
|---------|---------|
| Free XLM from Friendbot | Real XLM costs real money |
| Mistakes have no cost | Mistakes can be catastrophic |
| Fast iteration | Same speed, real stakes |
| Resets periodically | Permanent history |

### Network Configuration Pattern

**Vibecoding prompt:**
> "Write a Stellar network configuration module that: exports testnet and mainnet configs (Horizon URL, Soroban RPC URL, network passphrase, Friendbot URL), has a NETWORK environment variable that switches between them, throws an error if NETWORK is set to 'mainnet' without explicit confirmation, includes a helper to get Friendbot funds in testnet mode."

### Pre-Mainnet Checklist

Before switching from testnet to mainnet:
- [ ] All functions tested with adversarial inputs
- [ ] Error handling covers every known failure mode
- [ ] Soroban contracts audited (vibecoded security review)
- [ ] Key management reviewed — no hardcoded secrets
- [ ] Network indicator visible in UI — users know which network they're on
- [ ] Rate limiting implemented for any automated processes
- [ ] Monitoring set up for your Stellar address

---

## Part 7: Monitoring & Observability

### Watching Your Accounts

Use Horizon SSE to monitor accounts in production:

**Vibecoding prompt:**
> "Write a Node.js monitoring service that: subscribes to Horizon SSE for a list of Stellar addresses, logs all incoming payments to a database (timestamp, from, to, amount, asset, memo), sends an alert if any payment exceeds a threshold amount, reconnects automatically if the SSE stream drops. Use the @stellar/stellar-sdk streaming API."

### Stellar Expert for Transparency

Stellar Expert (stellarexpert.org) provides a full public audit trail for any address. Always include a link to the user's account in your dApp UI — it builds trust and gives users full visibility.

---

## Part 8: Security Checklist — Complete Reference

### For Every Stellar Application

| Area | Check |
|------|-------|
| Keys | Secret keys only in env vars, never committed to git |
| Keys | Users sign via Freighter — you never see their secret key |
| Keys | Separate issuer, distributor, and hot wallet keys |
| Inputs | All addresses validated with StrKey.decodeEd25519PublicKey |
| Inputs | All amounts validated (positive, max 7 decimals) |
| Inputs | Memos validated (max 28 bytes) |
| Transactions | Always set setTimeout(30) or appropriate timeout |
| Transactions | Error handling covers all common result codes |
| Network | Testnet thoroughly tested before mainnet |
| Network | Clear network indicator in UI |
| Soroban | Every state-changing function has require_auth() |
| Soroban | Integer arithmetic uses checked_add/checked_sub |
| Soroban | Initialisation guard prevents re-initialisation |
| Soroban | Simulated before submitting |
| Monitoring | SSE stream monitors critical addresses |
| Monitoring | Alerting on large or unexpected transactions |

---

## Module Summary

| Topic | Key Principle |
|-------|--------------|
| Key management | Never handle secret keys — use Freighter or env vars |
| Input validation | Validate everything before building a transaction |
| Soroban auth | require_auth() on every state-changing function |
| Integer safety | checked_add/checked_sub — no silent overflow |
| Transaction safety | Always setTimeout(), simulate before submit |
| Testing | Testnet first, adversarial test cases |
| Monitoring | SSE streaming for real-time account monitoring |

---

## Glossary for Module 7

| Term | Definition |
|------|-----------|
| Secret key | The private Stellar key — never expose to dApps or servers |
| StrKey | Stellar's encoding library — use to validate addresses |
| Stroop | Smallest Stellar unit (1 XLM = 10,000,000 stroops) |
| require_auth() | Soroban authentication check — panics if caller didn't sign |
| Timebound | Transaction expiry window — prevents indefinite replay |
| Friendbot | Testnet faucet that funds new accounts |
| Cold storage | Offline key storage — used for high-value issuer keys |
| Result codes | Horizon error codes identifying why a transaction failed |
| Simulation | Soroban dry-run to calculate fees before submitting |
| SSE monitoring | Real-time account watching via Server-Sent Events |
