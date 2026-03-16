# Vibecode Blockchain: Module 8 — Capstone: Build a Remittance Application

## Course Context
Module 8 is the capstone of the "Vibecode Blockchain" course. Students have mastered all the building blocks: Stellar accounts, XLM payments, custom assets, the DEX with path payments, Soroban smart contracts, full-stack dApp development, and security best practices. Now they vibecode a complete, portfolio-worthy remittance application that demonstrates every skill learned in the course.

---

## Part 1: The Project — What We're Building

### Overview
A **Global Remittance dApp** that lets users send money across borders, converting between currencies in a single Stellar transaction. This is a real-world application solving a real problem — the $40+ billion remittance market where traditional services charge 5–10% fees and take 2–5 days.

Our dApp demonstrates why Stellar matters: same conversion, 5 seconds, fraction of a cent.

### Application Features
1. **Send remittances** — convert USD (USDC) to any currency in one path payment
2. **Connect Freighter** — wallet-based authentication, no signup required
3. **Real exchange rates** — from Stellar DEX order books via Horizon
4. **Transaction history** — real-time SSE streaming
5. **Soroban escrow** — optional held payment with arbiter approval
6. **Security-first** — all Module 7 practices applied

### The Architecture

```
┌──────────────────────────────────────────────────────────┐
│  FRONTEND (React + Vite + Tailwind)                      │
│  ├── RemittanceForm — currency conversion UI             │
│  ├── ExchangeRateDisplay — live DEX prices               │
│  ├── EscrowPanel — Soroban escrow interaction            │
│  ├── TransactionHistory — SSE real-time feed             │
│  └── WalletConnect — Freighter integration               │
├──────────────────────────────────────────────────────────┤
│  STELLAR BLOCKCHAIN                                      │
│  ├── Horizon API — path payment execution                │
│  ├── DEX — exchange rate discovery + routing             │
│  ├── Soroban — optional escrow contract                  │
│  └── SSE streams — real-time data                        │
└──────────────────────────────────────────────────────────┘
```

---

## Part 2: Project Setup

### Initialise the Project

**Vibecoding prompt:**
> "Create a new React + Vite project called stellar-remittance. Install these dependencies: @stellar/stellar-sdk, @stellar/freighter-api, tailwindcss, buffer. Set up vite.config.js with the Buffer polyfill needed for the Stellar SDK. Create a clean project structure with: src/components/, src/hooks/, src/utils/, src/context/. Include a .env.example with VITE_NETWORK, VITE_HORIZON_URL, VITE_SOROBAN_RPC_URL, VITE_CONTRACT_ID."

### Project Structure
```
stellar-remittance/
├── src/
│   ├── components/
│   │   ├── WalletConnect.jsx
│   │   ├── RemittanceForm.jsx
│   │   ├── ExchangeRateDisplay.jsx
│   │   ├── EscrowPanel.jsx
│   │   └── TransactionHistory.jsx
│   ├── hooks/
│   │   ├── useFreighter.js
│   │   ├── useExchangeRate.js
│   │   └── useTransactionStream.js
│   ├── utils/
│   │   ├── stellar.js        (transaction building)
│   │   ├── validation.js     (input validation)
│   │   └── errorHandler.js   (error mapping)
│   ├── context/
│   │   └── StellarContext.jsx
│   └── App.jsx
├── .env.example
└── vite.config.js
```

---

## Part 3: The Stellar Context

**Vibecoding prompt:**
> "Write the StellarContext for the remittance app. It should provide: publicKey and connect/disconnect functions (Freighter), network toggle (testnet/mainnet), Horizon server instance, Soroban RPC server instance. Include a networkConfig object with the correct URLs and passphrase for each network."

### Network Configuration
```javascript
const NETWORKS = {
  testnet: {
    horizonUrl: 'https://horizon-testnet.stellar.org',
    sorobanRpcUrl: 'https://soroban-testnet.stellar.org',
    networkPassphrase: Networks.TESTNET,
    friendbotUrl: 'https://friendbot.stellar.org'
  },
  mainnet: {
    horizonUrl: 'https://horizon.stellar.org',
    sorobanRpcUrl: 'https://soroban-mainnet.stellar.org',
    networkPassphrase: Networks.PUBLIC
  }
};
```

---

## Part 4: Exchange Rate Discovery

### Getting Live Rates from the DEX

**Vibecoding prompt:**
> "Write a React hook called useExchangeRate that:
> 1. Takes a selling asset (e.g., USDC) and a buying asset (e.g., BRL stablecoin)
> 2. Uses Horizon's strictSendPaths to find the best conversion path and rate
> 3. Updates every 10 seconds to reflect current DEX prices
> 4. Returns: { rate, path, loading, error }
> 5. Handles the case where no path exists
> Use @stellar/stellar-sdk Server.strictSendPaths()."

### Path Payment Rate Calculation
```javascript
// How to calculate rate from path payment paths
const paths = await server.strictSendPaths(
  sourceAsset,      // e.g., USDC
  sourceAmount,     // e.g., '100'
  [destinationAsset] // e.g., BRL
).call();

// paths.records[0].destination_amount = how much BRL you get for 100 USDC
const rate = parseFloat(paths.records[0].destination_amount) / parseFloat(sourceAmount);
```

---

## Part 5: The RemittanceForm Component

**Vibecoding prompt:**
> "Write a React RemittanceForm component for the remittance dApp:
> - Two dropdowns: send currency (USD/USDC, EUR, GBP) and receive currency (BRL, PHP, MXN, KES)
> - Amount input (what you're sending)
> - Display calculated amount to receive (from useExchangeRate hook)
> - Recipient Stellar address input with validation
> - Submit button: builds and signs a strictSendPayment transaction via Freighter
> - Success: show transaction hash and Stellar Expert link
> - Error: user-friendly message from the error handler
> - Disable during transaction processing
> Use Tailwind CSS with a clean, modern design."

### Building the Path Payment Transaction
```javascript
// Key pattern for remittance path payment
const operation = Operation.pathPaymentStrictSend({
  sendAsset: USDC_ASSET,
  sendAmount: '100',          // How much USDC to send
  destination: recipientKey,
  destAsset: BRL_ASSET,
  destMin: '485',             // Min BRL to receive (slippage tolerance)
  path: exchangePath          // Route through DEX
});
```

---

## Part 6: The Soroban Escrow Feature

### Optional Held Payment

Some remittances need confirmation before release — a family member sends money but it's held until the recipient confirms receipt.

**Vibecoding prompt:**
> "Write a React EscrowPanel component for the optional escrow feature:
> - Toggle to enable escrow mode on the remittance form
> - When enabled: shows arbiter address input (the trusted third party who approves release)
> - Connects to the deployed Soroban escrow contract (VITE_CONTRACT_ID)
> - Shows escrow status (Pending/Released/Refunded) for the connected wallet's escrows
> - Release and Refund buttons (only shown to arbiter)
> - Uses SorobanRpc.Server for contract calls via Freighter signing"

---

## Part 7: Transaction History with SSE

**Vibecoding prompt:**
> "Write a React TransactionHistory component using Horizon SSE streaming:
> - Shows the last 20 transactions for the connected account
> - Each row: direction icon (sent/received), amount + asset, counterparty (truncated), timestamp
> - New transactions appear at the top with a green flash animation
> - For path payments: show 'sent X USDC → received Y BRL' in a single row
> - Clicking a transaction opens Stellar Expert in a new tab
> Clean up the SSE stream on unmount."

---

## Part 8: Putting It Together — App Layout

**Vibecoding prompt:**
> "Write the main App.jsx for the stellar-remittance dApp:
> - Header: logo, WalletConnect, network badge (TESTNET in yellow, MAINNET in red)
> - Not connected: hero with value proposition ('Send money globally in 5 seconds for less than a cent') and connect CTA
> - Connected: 2-column layout — RemittanceForm and ExchangeRateDisplay left, EscrowPanel right
> - Below: full-width TransactionHistory
> - Footer: disclaimer ('This is a demonstration dApp. Use testnet only.') and links
> Dark theme with Tailwind CSS."

---

## Part 9: Security Audit — Apply Everything from Module 7

**Final vibecoding prompt:**
> "Review all the code in this remittance dApp for security issues. Specifically:
> 1. Input validation — are all user inputs validated before building transactions?
> 2. Key handling — do any components accept or store secret keys?
> 3. Transaction safety — do all transactions have setTimeout set?
> 4. Error handling — are all Horizon result codes handled gracefully?
> 5. Network safety — is testnet/mainnet clearly indicated?
> 6. Slippage protection — is destMin set correctly in path payments?
> List every issue found and provide the corrected code."

### Slippage Tolerance — Critical for Path Payments

```javascript
// WRONG — no slippage protection
const destMin = '0';

// CORRECT — 1% slippage tolerance
const expectedAmount = parseFloat(estimatedAmount);
const destMin = (expectedAmount * 0.99).toFixed(7).toString();
```

---

## Part 10: Deployment

**Vibecoding prompt:**
> "Provide complete deployment instructions for the stellar-remittance dApp:
> 1. Build command and environment variable setup
> 2. Deploy to Vercel with the correct environment variables
> 3. Deploy to IPFS via Pinata for full decentralisation
> 4. What changes are needed to switch from testnet to mainnet?
> Include all CLI commands."

---

## Module Summary — Course Complete!

### What You've Built
Over this course, you vibecoded:
- ✅ Stellar account management and XLM payments
- ✅ Custom token issuance and distribution
- ✅ DEX trading with order books and path payments
- ✅ Soroban smart contracts (counter, escrow, voting)
- ✅ Full-stack React dApp with Freighter wallet
- ✅ Security-hardened, production-ready code
- ✅ A real remittance application

### The Vibecoding Approach
You didn't memorise every Stellar API — you learned to:
1. **Describe** what you want in plain English
2. **Read and understand** what Claude Code generated
3. **Verify** the logic and security
4. **Iterate** to improve

That's the skill that transfers to every blockchain, every framework, every new technology.

---

## Glossary for Module 8

| Term | Definition |
|------|-----------|
| Remittance | International money transfer, traditionally expensive and slow |
| Path payment | Stellar operation converting assets in a single transaction via DEX |
| strictSendPayment | Path payment type where you specify the exact amount you send |
| strictReceivePayment | Path payment type where you specify the exact amount recipient gets |
| Slippage | Difference between expected and actual exchange rate during a trade |
| destMin | Minimum amount recipient must receive (slippage protection) |
| Escrow | Held payment released by a trusted third party (arbiter) |
| USDC | USD-pegged stablecoin available on Stellar (Circle's token) |
| Anchor | Stellar term for institutions that bridge fiat and blockchain assets |
| Portfolio project | A completed, deployable project that demonstrates your skills to employers |
