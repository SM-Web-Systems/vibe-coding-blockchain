# Module 2: Your First Stellar Payment

> **Course:** Vibecode Blockchain | **Duration:** 60 minutes | **Level:** Total Beginner

---

## Welcome

In Module 1 you learned what Stellar is, set up your environment, and got your first testnet account. Now it's time to actually **do something with it**.

In this module you'll vibecode scripts that:
- Create a second account to receive payments
- Send XLM from one account to another
- Read transaction history
- Explore account balances and assets in real-time

Everything runs on testnet. No real money involved.

---

## Part 1: The Stellar JavaScript SDK

The **Stellar JavaScript SDK** (`@stellar/stellar-sdk`) is the official library for interacting with Stellar from Node.js. It handles the heavy lifting: building transactions, signing them cryptographically, and talking to the network.

```bash
npm install @stellar/stellar-sdk
```

### The Horizon Server
You communicate with Stellar through **Horizon** — an HTTP API layer:
- **Testnet:** `https://horizon-testnet.stellar.org`
- **Mainnet:** `https://horizon.stellar.org`

**Always use testnet during development.** When verifying Claude-generated code, the first thing to check is which URL is being used.

---

## Part 2: Creating a Second Account

To send a payment you need two accounts. Let's create a receiver.

**Prompt Claude Code:**
> *"Write a Node.js script using the Stellar testnet that: generates a new Stellar keypair, funds it using Friendbot, verifies the account by loading it and logging the XLM balance, and saves the keypair to a JSON file called 'receiver-account.json'. Add a warning that the secret key must be kept secure."*

**What to verify before running:**
- Horizon URL points to testnet (`horizon-testnet.stellar.org`)
- Secret key is saved to file, not just logged repeatedly
- Balance is confirmed after Friendbot funding

> **Note:** Unlike Ethereum where any address can receive funds, Stellar accounts must be **funded with at least 1 XLM to exist on the ledger**. The `createAccount` operation handles this on mainnet — Friendbot does it for free on testnet.

---

## Part 3: Sending Your First Payment

### How Payments Work — The Flow

```
1. LOAD    → Fetch sender's account from Horizon (gets sequence number)
2. BUILD   → Create transaction with Payment operation
3. SIGN    → Sign with sender's secret key + network passphrase
4. SUBMIT  → Send to Horizon
5. VERIFY  → Check the transaction on Stellar Expert
```

### The Sequence Number

Every Stellar account has a **sequence number** that auto-increments with each transaction. This prevents the same transaction being submitted twice. The SDK handles this automatically when you `loadAccount()` before building — which is why that step is non-optional.

### Transaction Fees

Every transaction costs a small fee in XLM:
- **Base fee:** 100 stroops per operation
- **1 stroop** = 0.0000001 XLM
- **Simple payment fee:** ~0.000001 XLM (essentially free)

### Vibecoding the Payment Function

**Prompt Claude Code:**
> *"Write a Node.js function called sendPayment that: takes senderSecretKey, receiverPublicKey, amount (in XLM), and optional memo as parameters; loads the sender's account from Stellar testnet Horizon; builds a transaction with a payment operation for the XLM amount; signs with Networks.TESTNET; submits and returns the transaction hash on success. Handle errors clearly — insufficient balance, destination not found, invalid keypair."*

**Critical things to verify:**
| Check | What to look for |
|-------|----------------|
| Network | `Networks.TESTNET` (not PUBLIC/mainnet) |
| Load first | `server.loadAccount(senderPublicKey)` before building |
| Amount type | Amount is a **string** like `"10"` not a number |
| Timeout | `.setTimeout(30)` on transaction builder |
| Error handling | `error.response.data.extras.result_codes` in catch block |

### The Memo Field

Any Stellar transaction can carry an optional **memo** — up to 28 bytes of text. Exchanges use memos to identify which customer sent a payment.

```
"Payment for invoice #123"  ← valid memo
```

---

## Part 4: Reading Transaction History

### Manual Method — Stellar Expert
Before writing code, explore manually:
1. Go to `stellar.expert/explorer/testnet`
2. Enter your public key
3. See: balance, transaction list, operations, assets

### Programmatic Method — Vibecoded

**Prompt Claude Code:**
> *"Write a Node.js script that takes a Stellar public key, fetches the last 10 transactions from testnet Horizon, and for each transaction displays: date/time, transaction hash (first 16 chars), fee paid, memo. For each payment operation, show: direction (sent/received), amount, asset, counterparty (first 16 chars)."*

**Verify:**
- Uses `.limit(10)` for pagination
- Shows both sent AND received payments
- Timestamps in readable format

---

## Part 5: Account Explorer

**Prompt Claude Code:**
> *"Write a Node.js function called exploreAccount that takes a public key, loads the account from testnet, displays all balances (XLM and other assets) in a formatted table, shows trustlines established, and handles account-not-found with a helpful error message."*

Every Stellar account has:
- **Balances** — one entry per asset held (always includes XLM)
- **Trustlines** — custom assets the account can hold
- **Sequence number** — how many transactions it has sent
- **Signers** — for multi-signature setups

---

## Part 6: Common Errors & How to Handle Them

| Error | Cause | Fix |
|-------|-------|-----|
| 404 Not Found | Account not funded yet | Use Friendbot (testnet) |
| Insufficient funds | Not enough XLM | Check balance first |
| No trustline | Sending non-XLM to account without trustline | Receiver must add trustline |
| Bad sequence | Reused stale account object | Always reload account fresh |
| Transaction malformed | Wrong network passphrase | Check `Networks.TESTNET` |

**Always inspect the full error:**
```javascript
} catch (error) {
  if (error.response?.data) {
    console.error(error.response.data.extras.result_codes);
  }
}
```

---

## Part 7: Build a Payment CLI

### The Capstone for This Module

**Prompt Claude Code:**
> *"Create a Node.js CLI script called stellar-pay.js that: reads amount, recipient, memo from process.argv; loads sender secret from 'sender-account.json'; validates recipient account exists; builds, signs, submits the payment; prints the transaction hash and a Stellar Expert testnet link. Add input validation for amount (positive number) and recipient (valid public key format)."*

When it works, you'll be able to run:
```bash
node stellar-pay.js 5 RECIPIENT_PUBLIC_KEY "Thanks for the coffee"
```

And see:
```
✅ Payment sent!
Hash: abc123...
View: https://stellar.expert/explorer/testnet/tx/abc123...
```

---

## Part 8: Real-Time Payment Streaming (Bonus)

Horizon supports real-time payment notifications via Server-Sent Events (SSE). You can watch for incoming payments without polling.

**Prompt Claude Code:**
> *"Write a Node.js script that takes a public key, subscribes to incoming payments on Stellar testnet using SSE streaming, and when a payment arrives prints: amount, asset type, sender address, and time. Keep running until Ctrl+C."*

This is the foundation for real-time payment dashboards, e-commerce checkout confirmations, and remittance trackers.

---

## Key SDK Patterns to Memorise

```javascript
// Load account
const account = await server.loadAccount(publicKey);

// Build transaction
const tx = new TransactionBuilder(account, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET
})
.addOperation(Operation.payment({
  destination: recipient,
  asset: Asset.native(),  // XLM
  amount: "10"            // always a string!
}))
.setTimeout(30)
.build();

// Sign
tx.sign(Keypair.fromSecret(secretKey));

// Submit
const result = await server.submitTransaction(tx);
console.log(result.hash);
```

---

## Module Summary

| Concept | Key Rule |
|---------|----------|
| Amounts | Always strings — `"10"` not `10` |
| Network | Always `Networks.TESTNET` during development |
| Load first | Always `loadAccount()` before building a transaction |
| Fee | 100 stroops ≈ 0.000001 XLM — negligible |
| Memo | Optional, 28 bytes max, useful for payment references |
| Errors | Check `result_codes` in Horizon error response |
| Streaming | SSE gives real-time payment notifications |

---

## What's Next

**Module 3** covers custom assets — issuing your own token on Stellar. You'll create a trustline, issue tokens, and distribute them to other accounts. All vibecoded.
