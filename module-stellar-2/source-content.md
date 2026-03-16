# Vibecode Blockchain: Module 2 — Your First Stellar Payment

## Course Context
This is Module 2 of the "Vibecode Blockchain" course — a 10-hour beginner course teaching total beginners to build on the Stellar blockchain using AI-assisted coding (vibecoding) with Claude Code. Module 1 covered Stellar foundations, key concepts, and setup. Module 2 builds the first real application: sending XLM payments and reading account data.

---

## Part 1: Recap & What We're Building

### What You Already Know (From Module 1)
- Stellar is a blockchain for fast, cheap, global payments
- XLM (Lumens) is the native currency
- Every account has a public key (address) and secret key (password)
- Testnet is your free sandbox
- Vibecoding = Prompt → Verify → Iterate with Claude Code

### What You'll Build in Module 2
By the end of this module you will have vibecoded and run:
1. A script to create and fund a second testnet account
2. A payment function that sends XLM from one account to another
3. A transaction reader that fetches and displays your transaction history
4. A basic account explorer that shows balance, assets, and trustlines

All of this uses the **Stellar JavaScript SDK** and runs on the testnet. No real money involved.

---

## Part 2: The Stellar JavaScript SDK

### What It Is
The Stellar JavaScript SDK (`@stellar/stellar-sdk`) is the official library for interacting with the Stellar network from Node.js or browser JavaScript. It handles:
- Keypair generation
- Account loading and balance checking
- Transaction building and signing
- Submitting transactions to the Horizon API
- Streaming real-time updates

### How to Install
```bash
npm install @stellar/stellar-sdk
```

### Key Imports You'll Use
```javascript
const { Keypair, Networks, TransactionBuilder, Operation, Asset, Server } = require('@stellar/stellar-sdk');
```

Or with the newer import style:
```javascript
import { Keypair, Networks, TransactionBuilder, Operation, Asset } from '@stellar/stellar-sdk';
import { Horizon } from '@stellar/stellar-sdk';
```

### The Horizon Server
Horizon is Stellar's HTTP API layer. You interact with the network through Horizon:
- **Testnet:** `https://horizon-testnet.stellar.org`
- **Mainnet:** `https://horizon.stellar.org`

Always use testnet during development.

---

## Part 3: Creating a Second Account

### Why You Need Two Accounts
To send a payment, you need a sender and a receiver. In this module we'll create a second testnet account to receive your payment.

### The Create Account Operation
In Stellar, creating an account requires sending it the minimum balance (1 XLM) using the `createAccount` operation. You cannot just "register" a new address — it must be funded to exist on the ledger.

### Vibecoded Approach
Instead of learning the SDK from scratch, you'll prompt Claude Code:

**Prompt:**
> "Write a Node.js script using the Stellar testnet that:
> 1. Generates a new Stellar keypair (public key + secret key)
> 2. Funds it using Friendbot
> 3. Verifies the account was created by loading it and logging the XLM balance
> Save the keypair to a JSON file called 'receiver-account.json' for use in later scripts.
> Add a warning that the secret key must be kept secure."

**What to Verify:**
- Does the script use Horizon testnet URL (not mainnet)?
- Is the secret key being written to a local file (not printed in logs beyond initial creation)?
- Does it confirm the account balance after funding?

---

## Part 4: Sending Your First Payment

### How Payments Work on Stellar

Every payment on Stellar follows this flow:
1. **Load** the sender's account (to get the sequence number)
2. **Build** a transaction with a Payment operation
3. **Sign** the transaction with the sender's secret key
4. **Submit** the transaction to Horizon
5. **Verify** the transaction appeared on the ledger

### The Sequence Number
Every Stellar account has a **sequence number** that increments with each transaction. This prevents replay attacks (sending the same transaction twice). The SDK handles this automatically when you load the account before building a transaction.

### Transaction Fees
Every Stellar transaction requires a fee paid in XLM. The base fee is **100 stroops** (0.000001 XLM) per operation. For a simple payment (one operation), the fee is negligible.

### The Payment Vibecoding Prompt
> "Write a Node.js function called sendPayment that:
> 1. Takes a senderSecretKey, receiverPublicKey, amount (in XLM), and optional memo as parameters
> 2. Loads the sender's account from the Stellar testnet Horizon server
> 3. Builds a transaction with a payment operation for the specified XLM amount
> 4. Signs and submits the transaction
> 5. Returns the transaction hash on success
> 6. Handles errors clearly — especially insufficient balance and destination account not found
> Use the official @stellar/stellar-sdk package."

**What to Verify:**
- Is it connecting to testnet (not mainnet)?
- Does it load the sender account before building (to get current sequence number)?
- Does it use `Networks.TESTNET` when signing?
- Are errors handled for: account not found, insufficient funds, invalid keypair?

### Memo Field
Stellar transactions support an optional **memo** — a short text message attached to the transaction (max 28 bytes). Memo is commonly used by exchanges to identify which customer sent a payment. Example:
```javascript
.addMemo(Memo.text('Payment for invoice #123'))
```

---

## Part 5: Reading Transaction History

### Using the Stellar Expert Explorer
Before writing code, learn to read your transactions manually:
1. Go to `stellar.expert/explorer/testnet`
2. Enter your public key
3. You'll see: balance, transaction history, operations, assets held

### Fetching Transactions Programmatically
Horizon provides REST endpoints for querying account data. The SDK wraps these in a clean JavaScript API.

### The Transaction History Prompt
> "Write a Node.js script that:
> 1. Takes a Stellar public key as input
> 2. Fetches the last 10 transactions for that account from the testnet Horizon server
> 3. For each transaction, displays: the date/time, transaction hash (first 16 chars), fee paid, and memo (if any)
> 4. For each payment operation within those transactions, shows: direction (sent/received), amount, asset type, and counterparty address (first 16 chars)"

**What to Verify:**
- Does it paginate correctly (using `limit(10)`)?
- Does it show both sent AND received payments?
- Are timestamps displayed in a human-readable format?

---

## Part 6: Account Explorer — Balance and Assets

### Reading Account Data
Every Stellar account has:
- **Balances** — one per asset held (including XLM)
- **Trustlines** — which assets the account has authorised
- **Data entries** — arbitrary key-value pairs stored on-chain
- **Signers** — accounts authorised to sign transactions (for multisig)
- **Flags** — account settings set by the issuer

### The Account Explorer Prompt
> "Write a Node.js function called exploreAccount that takes a public key and:
> 1. Loads the account from Stellar testnet
> 2. Displays all balances (XLM and any other assets) in a formatted table
> 3. Shows when the account was last modified (sequence number gives a hint)
> 4. Lists any trustlines established on the account
> 5. Handles the case where the account does not exist on testnet with a helpful error message"

---

## Part 7: Error Handling Patterns on Stellar

### Common Errors and How to Handle Them

**Account Not Found (404)**
Occurs when: trying to load an account that hasn't been funded yet, or using a public key that doesn't exist on the network.
```
Error: Request failed with status code 404
```
Fix: Fund the account via Friendbot (testnet) or ensure the account exists before sending.

**Insufficient Funds**
Occurs when: the sender doesn't have enough XLM to cover the payment plus transaction fee plus minimum reserve.
Fix: Check the balance before building the transaction.

**Destination Not Accepting Payments (No Trustline)**
Occurs when: trying to send a non-XLM asset to an account that hasn't established a trustline for it.
Fix: The receiver must first establish a trustline for the asset.

**Bad Sequence**
Occurs when: two transactions are submitted simultaneously or a cached account object is reused.
Fix: Always load the account fresh from Horizon before building each transaction.

**Transaction Malformed**
Occurs when: the transaction is constructed incorrectly (wrong network passphrase, invalid amount format, etc.).
Fix: Ensure you're using `Networks.TESTNET` for testnet and amounts are strings in XLM (not numbers).

### Error Handling Best Practice
Always wrap Stellar operations in try/catch and inspect the error response:
```javascript
try {
  const result = await server.submitTransaction(transaction);
  console.log('Success:', result.hash);
} catch (error) {
  if (error.response && error.response.data) {
    console.error('Transaction failed:', error.response.data.extras.result_codes);
  } else {
    console.error('Error:', error.message);
  }
}
```

---

## Part 8: Practical Exercise — Build a Payment CLI

### The Challenge
Using everything in this module, vibecode a command-line payment tool called `stellar-pay.js` that:
1. Accepts command-line arguments: `node stellar-pay.js AMOUNT RECIPIENT_PUBLIC_KEY "MEMO"`
2. Reads the sender's secret key from `sender-account.json`
3. Validates that the recipient account exists before attempting the payment
4. Sends the payment
5. Prints the Stellar Expert URL to view the transaction: `https://stellar.expert/explorer/testnet/tx/TRANSACTION_HASH`

**Prompt to give Claude Code:**
> "Create a Node.js CLI script called stellar-pay.js that sends XLM on the Stellar testnet.
> It should: read arguments from process.argv for amount, recipient, and memo. Load the sender secret from 'sender-account.json'. Check the recipient account exists. Build, sign, and submit the payment transaction. Print the transaction hash and a Stellar Expert link on success. Handle all common Stellar errors with clear messages. Add input validation for amount (must be positive number) and recipient (must be valid public key format)."

---

## Part 9: Understanding What Claude Code Generated

### Key SDK Patterns to Recognize

**Loading an account:**
```javascript
const account = await server.loadAccount(publicKey);
```

**Building a transaction:**
```javascript
const transaction = new TransactionBuilder(account, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET
})
.addOperation(Operation.payment({
  destination: recipientPublicKey,
  asset: Asset.native(), // XLM
  amount: "10" // always a string
}))
.setTimeout(30) // transaction expires in 30 seconds
.build();
```

**Signing:**
```javascript
transaction.sign(Keypair.fromSecret(senderSecretKey));
```

**Submitting:**
```javascript
const result = await server.submitTransaction(transaction);
```

### Amount Formatting
Stellar amounts are always **strings**, not numbers. `"10"` means 10 XLM. `"0.5"` means 0.5 XLM. This prevents floating-point precision errors.

### Network Passphrase
The network passphrase distinguishes testnet from mainnet transactions:
- Testnet: `Networks.TESTNET` = `"Test SDF Network ; September 2015"`
- Mainnet: `Networks.PUBLIC` = `"Public Global Stellar Network ; September 2015"`

**Critical:** Always verify the network passphrase in generated code. Using the mainnet passphrase in a testnet script (or vice versa) will cause transactions to fail.

---

## Part 10: Streaming Real-Time Payments

### What Streaming Is
Horizon supports Server-Sent Events (SSE) for real-time updates. You can subscribe to payment streams and receive notifications as payments arrive on an account — without polling.

### The Streaming Prompt
> "Write a Node.js script that:
> 1. Takes a public key and subscribes to incoming payments on the Stellar testnet
> 2. When a new payment arrives, print: the amount, asset type, sender address, and time
> 3. Keep the stream open indefinitely until the user presses Ctrl+C
> 4. Handle connection errors with automatic reconnection"

This is the foundation for building real-time payment notifications — useful in e-commerce, remittances, and DeFi applications.

---

## Module Summary

| Concept | What to Remember |
|---------|----------------|
| SDK Install | `npm install @stellar/stellar-sdk` |
| Horizon URL | Always testnet: `https://horizon-testnet.stellar.org` |
| Create Account | Must fund with XLM to exist — use Friendbot on testnet |
| Payment Flow | Load account → Build → Sign (testnet passphrase) → Submit |
| Amounts | Always strings in XLM, never raw numbers |
| Sequence Number | Auto-managed by SDK when you load account first |
| Base Fee | 100 stroops = 0.000001 XLM per operation |
| Error Handling | Check `error.response.data.extras.result_codes` for Horizon errors |
| Memo | Optional 28-byte text attached to any transaction |
| Streaming | Subscribe to real-time payment events via SSE |

---

## Glossary for Module 2

| Term | Definition |
|------|-----------|
| Horizon | Stellar's HTTP API server for querying and submitting transactions |
| SDK | Software Development Kit — official library for a platform |
| Sequence Number | Per-account counter that increments with each transaction, prevents replay attacks |
| Stroop | Smallest unit of XLM (1 XLM = 10,000,000 stroops) |
| Base Fee | Minimum fee per operation (100 stroops = 0.000001 XLM) |
| Transaction Hash | Unique 64-character identifier for every Stellar transaction |
| Memo | Optional text message (28 bytes max) attached to a transaction |
| Network Passphrase | String identifying testnet vs mainnet for transaction signing |
| SSE | Server-Sent Events — Horizon's real-time streaming protocol |
| Asset.native() | The XLM asset in SDK terms |
| createAccount | Stellar operation that funds and creates a new account |
| Payment | Stellar operation that sends assets between two accounts |
