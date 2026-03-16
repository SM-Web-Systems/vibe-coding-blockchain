# Module 6: Full-Stack Stellar dApp

> **Course:** Vibecode Blockchain | **Duration:** 120 minutes | **Level:** Intermediate

---

## Welcome

You've learned payments, custom tokens, the DEX, and Soroban smart contracts. Now it's time to tie everything together into a **complete, deployable decentralised application** — the kind of project you can put in your portfolio and show to the world.

This module is where vibecoding truly shines: you'll build a full-stack dApp by describing what you want in plain English and letting Claude Code generate the React components, hooks, and utility functions. Your job is to understand what's generated, verify it's correct, and wire it all together.

---

## Part 1: dApp Architecture Overview

### What is a dApp?

A **decentralised application** (dApp) is a web application that interacts directly with a blockchain instead of a centralised server:

- **No central server** holds user funds or controls user accounts
- **Users connect their own wallet** and sign transactions themselves
- **Data lives on-chain** (or on decentralised storage like IPFS)
- **Smart contracts** handle business logic

### What We're Building

A **Token Dashboard dApp** with five capabilities:

1. Connect a Freighter wallet
2. View XLM and custom token balances
3. Send XLM payments to any Stellar address
4. Interact with a deployed Soroban counter contract
5. View real-time transaction history via SSE streaming

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│  FRONTEND (React + Vite)                                    │
│  ├── Wallet Connection (Freighter)                          │
│  ├── Transaction Builder UI                                 │
│  ├── Live Blockchain Data (Horizon streaming)               │
│  └── Contract Interaction Components                        │
├─────────────────────────────────────────────────────────────┤
│  BLOCKCHAIN LAYER                                           │
│  ├── Soroban Smart Contract (Rust/WASM)                     │
│  ├── Stellar Horizon API (payments, accounts, assets)       │
│  └── Soroban RPC (contract calls)                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Part 2: Freighter Wallet Integration

### What is Freighter?

**Freighter** is the official Stellar browser extension wallet — the MetaMask equivalent for Stellar. It:

- Stores users' Stellar keypairs **securely in the browser**
- Signs transactions on behalf of the user (**never exposes the secret key to dApps**)
- Supports both testnet and mainnet

```bash
npm install @stellar/freighter-api
```

### The useFreighter Hook

**Vibecoding prompt:**
> "Write a React hook called `useFreighter` that:
> 1. Checks if Freighter is installed (isConnected from @stellar/freighter-api)
> 2. Has a connect() function that requests access and returns the user's public key
> 3. Has a disconnect() function that clears the stored public key
> 4. Stores the public key in component state and localStorage for persistence
> 5. Returns: { publicKey, isConnected, connect, disconnect, error }
> Handle all errors gracefully — especially when Freighter is not installed."

### Transaction Signing — The Right Way

Instead of asking for a secret key (which dApps should **never** do), you submit the transaction XDR to Freighter for signing:

```javascript
// WRONG — never do this
const secretKey = prompt("Enter your secret key");
transaction.sign(Keypair.fromSecret(secretKey));

// CORRECT — send unsigned XDR to Freighter
const signedXDR = await signTransaction(transaction.toXDR(), { network: 'TESTNET' });
```

**Vibecoding prompt:**
> "Write a React utility function called `signAndSubmit` that:
> 1. Takes a built transaction (not yet signed)
> 2. Converts it to XDR (transaction.toXDR())
> 3. Sends to Freighter for signing using signTransaction() from @stellar/freighter-api
> 4. Converts the signed XDR back to a Transaction object
> 5. Submits to Horizon testnet
> 6. Returns the transaction hash on success
> Handle Freighter rejection (user clicked cancel) gracefully."

---

## Part 3: Frontend Setup — React + Vite

### Project Creation

**Vibecoding prompt:**
> "Create a new React + Vite project called `stellar-dashboard`. Install dependencies: @stellar/stellar-sdk, @stellar/freighter-api, and tailwindcss. Show the complete package.json and vite.config.js with Buffer polyfill for the Stellar SDK."

### The Buffer Polyfill

The Stellar SDK uses Node.js `Buffer` which isn't available in browsers by default:

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      buffer: 'buffer'
    }
  }
})
```

This is one of the most common stumbling blocks for Stellar frontend development — Claude Code will set it up correctly when you ask.

---

## Part 4: Core Components

### WalletConnect Component

**Vibecoding prompt:**
> "Write a React WalletConnect component that:
> - Shows a 'Connect Freighter' button when not connected
> - Shows the connected public key (truncated: first 6 + ... + last 6 chars) and a Disconnect button when connected
> - Uses the useFreighter hook
> - Includes a loading state while connecting
> Style with Tailwind CSS."

### BalanceDisplay Component

**Vibecoding prompt:**
> "Write a React BalanceDisplay component that:
> - Takes a publicKey prop
> - Fetches the account from Stellar Horizon testnet when publicKey changes
> - Displays all balances in a card: XLM balance prominently, other assets in a list
> - Shows a loading skeleton while fetching
> - Handles account-not-found error gracefully
> - Refreshes every 10 seconds
> Use the @stellar/stellar-sdk Horizon server."

### PaymentForm Component

**Vibecoding prompt:**
> "Write a React PaymentForm component for sending XLM on Stellar testnet:
> - Inputs: recipient address, amount, memo (optional)
> - Validate recipient is a valid Stellar public key (starts with G, 56 chars)
> - Validate amount is positive number
> - On submit: build transaction, sign with Freighter, submit
> - Show success with transaction hash and Stellar Expert link
> - Show clear error messages for common failures (account not found, insufficient balance)
> - Disable submit button while transaction is in progress
> Use the signAndSubmit utility."

### TransactionHistory Component

**Vibecoding prompt:**
> "Write a React TransactionHistory component that:
> - Takes a publicKey prop
> - Fetches the last 10 transactions from Horizon testnet
> - Displays each as a row: type icon (send/receive), amount, counterparty (truncated), time ago
> - Uses Horizon SSE streaming to show new transactions in real-time without page refresh
> - Highlights new transactions with a brief animation
> Use React useEffect for the SSE stream and clean it up on unmount."

### ContractInteraction Component

**Vibecoding prompt:**
> "Write a React ContractInteraction component for the Soroban Counter contract:
> - Displays the current counter value (fetched from contract on load)
> - Has an Increment button that calls the increment() function via Freighter
> - Shows a loading state while the transaction confirms
> - Updates the displayed count after successful increment
> - Handle errors and show them to the user
> Use SorobanRpc.Server from @stellar/stellar-sdk."

---

## Part 5: State Management

### StellarContext

**Vibecoding prompt:**
> "Write a React context called `StellarContext` that provides:
> - publicKey and setPublicKey
> - network (testnet/mainnet) with a toggle
> - horizon server instance for the current network
> - sorobanRpc server instance for the current network
> Wrap the app in this context so all components share the same connection."

### Real-Time Updates with Horizon SSE

Horizon's **Server-Sent Events** keep your UI in sync with the blockchain without polling:

**Vibecoding prompt:**
> "Write a React custom hook called `useAccountStream` that subscribes to real-time account updates from Stellar Horizon testnet. When the account's balance or sequence number changes, re-fetch and return the updated account object. Clean up the stream when the component unmounts."

```
User sends payment
      ↓
Horizon receives transaction
      ↓
SSE stream pushes update
      ↓
useAccountStream fires
      ↓
BalanceDisplay re-renders with new balance
```

---

## Part 6: Putting It All Together

### App Layout

**Vibecoding prompt:**
> "Write the main App.jsx for the Stellar dashboard dApp. Layout:
> - Top nav bar with the app title and WalletConnect component
> - When not connected: hero section explaining the app with connect CTA
> - When connected: 2-column grid with BalanceDisplay and ContractInteraction left, PaymentForm right
> - Below: full-width TransactionHistory
> - Footer with testnet warning and Stellar Expert link for the connected account
> Use Tailwind CSS for all styling. Dark theme."

### Environment Variables

**Vibecoding prompt:**
> "Set up environment variables for the Stellar dApp with a .env.example file. Include: VITE_NETWORK, VITE_HORIZON_URL, VITE_SOROBAN_RPC_URL, VITE_CONTRACT_ID. Show how to access these in React components with import.meta.env."

---

## Part 7: Deployment

### Building for Production

```bash
npm run build
```

This generates a static `dist/` folder that can be hosted anywhere — no server required.

### Hosting Options

**Vercel (simplest):**
```bash
npm install -g vercel
vercel --prod
```

**Netlify:**
Drag and drop the `dist/` folder to netlify.com — done in 30 seconds.

**IPFS (truly decentralised):**

**Vibecoding prompt:**
> "Show how to deploy the built Stellar dApp to IPFS using Pinata. Include the curl command to pin the dist folder and how to access it via the IPFS gateway."

Deploying to IPFS means your dApp itself is decentralised — no single server can take it down.

---

## Part 8: Security Checklist for dApps

### Before Going Live

| Check | Why |
|-------|-----|
| Never handle secret keys | Users sign via Freighter — you never see their key |
| Validate all user inputs | Prevent bad transactions before submitting |
| Use testnet first | Verify everything works before mainnet |
| Pin the contract ID | Don't let users provide arbitrary contract IDs |
| Handle Freighter rejection | Users can cancel — don't crash |
| Show clear network indicator | Warn if on testnet so users don't use real funds |
| Sanitise memo input | Max 28 bytes, no control characters |

### Common Mistakes to Avoid

```javascript
// WRONG — never ask users for their secret key
const secretKey = prompt("Enter your secret key");
transaction.sign(Keypair.fromSecret(secretKey));

// CORRECT — send unsigned XDR to Freighter for signing
const signedXDR = await signTransaction(transaction.toXDR(), { network: 'TESTNET' });
```

---

## Module Summary

| Component | Technology |
|-----------|-----------|
| Frontend | React + Vite + Tailwind CSS |
| Wallet | Freighter (@stellar/freighter-api) |
| Stellar API | @stellar/stellar-sdk Horizon |
| Contract calls | SorobanRpc.Server |
| Real-time data | Horizon SSE streaming |
| Signing | Freighter (never handle user keys) |
| Deployment | Vercel / Netlify / IPFS |

---

## Glossary for Module 6

| Term | Definition |
|------|-----------|
| dApp | Decentralised application — runs on blockchain, not central server |
| Freighter | Official Stellar browser wallet extension |
| XDR | External Data Representation — Stellar's binary transaction format |
| signTransaction | Freighter API call that signs a transaction without exposing the key |
| SSE | Server-Sent Events — Horizon's real-time streaming protocol |
| Vite | Fast modern build tool for React/Vue frontend projects |
| Buffer polyfill | Browser compatibility shim for Node.js Buffer API |
| SorobanRpc.Server | SDK object for connecting to Soroban RPC endpoint |
| simulateTransaction | Dry-run a Soroban call to get fees and validate before submitting |
| IPFS | InterPlanetary File System — decentralised content-addressed storage |

---

## What's Next

**Module 7** covers security and best practices across the entire Stellar ecosystem — auditing contracts, protecting user funds, common attack vectors, and building production-ready dApps safely.
