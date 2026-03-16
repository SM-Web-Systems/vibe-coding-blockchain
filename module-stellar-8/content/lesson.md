# Module 8: Capstone — Build a Remittance Application

> **Course:** Vibecode Blockchain | **Duration:** 120 minutes | **Level:** Intermediate

---

## Welcome — Your Final Project

This is it. You've learned every building block this course has to offer:

- ✅ Stellar accounts, XLM, and the fundamentals
- ✅ Payments and the Stellar SDK
- ✅ Custom tokens and asset issuance
- ✅ The DEX and cross-border path payments
- ✅ Soroban smart contracts
- ✅ Full-stack dApp with Freighter wallet
- ✅ Security and production best practices

Now you combine all of it into a **real-world application** that solves a genuine problem: international money transfers.

---

## Part 1: The Problem We're Solving

### Why Remittances Matter

Over **$800 billion** in remittances flow across borders every year — migrant workers sending money home to their families. Traditional services (Western Union, banks) charge 5–10% fees and take 2–5 days.

**Stellar's solution:** Convert USD to local currency through the DEX in a single transaction. Time: 5 seconds. Cost: less than $0.01.

### What We're Building

A **Global Remittance dApp** with:
1. Freighter wallet connection
2. Currency conversion via Stellar DEX path payments
3. Live exchange rate display
4. Optional Soroban escrow for held payments
5. Real-time transaction history

---

## Part 2: Project Setup

**Vibecoding prompt:**
> "Create a new React + Vite project called `stellar-remittance`. Install: @stellar/stellar-sdk, @stellar/freighter-api, tailwindcss, buffer. Set up vite.config.js with the Buffer polyfill. Create folder structure: src/components/, src/hooks/, src/utils/, src/context/. Include .env.example with VITE_NETWORK, VITE_HORIZON_URL, VITE_SOROBAN_RPC_URL, VITE_CONTRACT_ID."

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
│   │   ├── stellar.js        ← transaction building
│   │   ├── validation.js     ← input validation
│   │   └── errorHandler.js   ← Horizon error mapping
│   ├── context/
│   │   └── StellarContext.jsx
│   └── App.jsx
```

---

## Part 3: Exchange Rate Discovery

### Getting Live Rates from the DEX

The Stellar DEX has real-time liquidity. Use it to find current exchange rates:

**Vibecoding prompt:**
> "Write a React hook `useExchangeRate` that:
> 1. Takes selling asset (USDC) and buying asset (BRL stablecoin)
> 2. Uses Horizon's strictSendPaths to find the best path and rate
> 3. Updates every 10 seconds
> 4. Returns { rate, path, loading, error }
> Use @stellar/stellar-sdk Server.strictSendPaths()."

```javascript
// How rate discovery works
const paths = await server.strictSendPaths(
  sourceAsset,      // USDC
  '100',            // send 100 USDC
  [destinationAsset] // get BRL
).call();

// paths.records[0].destination_amount = BRL you get for 100 USDC
const rate = parseFloat(paths.records[0].destination_amount) / 100;
```

---

## Part 4: The RemittanceForm Component

**Vibecoding prompt:**
> "Write a React RemittanceForm component:
> - Send currency dropdown (USDC, EUR, GBP)
> - Receive currency dropdown (BRL, PHP, MXN, KES)
> - Amount input (what you're sending)
> - Display calculated receive amount from useExchangeRate
> - Recipient Stellar address input with validation
> - Submit: build strictSendPayment transaction, sign via Freighter, submit
> - Success: show hash and Stellar Expert link
> - Error: user-friendly message
> Disable while processing. Tailwind CSS, dark theme."

### The Path Payment Transaction

```javascript
// Core operation for currency conversion
const operation = Operation.pathPaymentStrictSend({
  sendAsset: USDC_ASSET,
  sendAmount: '100',          // Send exactly 100 USDC
  destination: recipientKey,
  destAsset: BRL_ASSET,
  destMin: '485',             // Receive at least 485 BRL (1% slippage)
  path: exchangePath          // Route through DEX
});
```

### Slippage Protection — Critical

```javascript
// WRONG — no slippage protection
const destMin = '0';

// CORRECT — 1% slippage tolerance
const expectedAmount = parseFloat(estimatedAmount);
const destMin = (expectedAmount * 0.99).toFixed(7).toString();
```

Without slippage protection, the recipient could receive much less than expected if the DEX rate moves between estimation and execution.

---

## Part 5: The Soroban Escrow Feature

For remittances that need confirmation before release:

**Vibecoding prompt:**
> "Write a React EscrowPanel component:
> - Toggle to enable escrow mode
> - When enabled: arbiter address input (trusted third party)
> - Connect to deployed Soroban escrow contract (VITE_CONTRACT_ID)
> - Show escrow status (Pending/Released/Refunded) for connected wallet
> - Release and Refund buttons for arbiter only
> - Use SorobanRpc.Server for contract calls via Freighter signing"

This combines the Soroban knowledge from Module 5 with the dApp patterns from Module 6.

---

## Part 6: Transaction History with SSE

**Vibecoding prompt:**
> "Write a React TransactionHistory component using Horizon SSE:
> - Last 20 transactions for connected account
> - Each row: direction (sent/received), amount + asset, counterparty, timestamp
> - New transactions: green flash animation at top
> - Path payments: show 'sent X USDC → received Y BRL' on one row
> - Click to open Stellar Expert
> Clean up SSE stream on unmount."

---

## Part 7: App Layout

**Vibecoding prompt:**
> "Write App.jsx for the remittance dApp:
> - Header: logo, WalletConnect, TESTNET badge (yellow) or MAINNET badge (red)
> - Not connected: hero with value prop ('Send money globally in 5 seconds for less than a cent') + connect CTA
> - Connected: RemittanceForm + ExchangeRateDisplay left, EscrowPanel right
> - Below: full-width TransactionHistory
> - Footer: disclaimer ('Demonstration dApp — testnet only') + Stellar Expert link
> Dark theme, Tailwind CSS."

---

## Part 8: Security Audit

Apply everything from Module 7:

**Vibecoding prompt:**
> "Review all the remittance dApp code for security issues:
> 1. Input validation — all user inputs validated before building transactions?
> 2. Key handling — no components accept or store secret keys?
> 3. Transaction safety — all transactions have setTimeout set?
> 4. Error handling — all Horizon result codes handled?
> 5. Network safety — testnet/mainnet clearly indicated?
> 6. Slippage protection — destMin set correctly in path payments?
> List every issue and provide corrected code."

### Common Issues to Find

| Issue | Fix |
|-------|-----|
| Missing setTimeout | Add `.setTimeout(30)` to all TransactionBuilder calls |
| No destMin | Calculate: `(estimated * 0.99).toFixed(7)` |
| No address validation | Use `StrKey.decodeEd25519PublicKey()` |
| Missing error handler | Map all Horizon result codes to user messages |

---

## Part 9: Deployment

**Vibecoding prompt:**
> "Complete deployment instructions for stellar-remittance:
> 1. Build command and environment variable setup
> 2. Deploy to Vercel with correct env vars
> 3. Deploy to IPFS via Pinata for full decentralisation
> 4. What changes are needed to switch testnet → mainnet?
> Include all CLI commands."

### Testnet to Mainnet Checklist

Before switching to mainnet:
- [ ] All features tested with real and adversarial inputs on testnet
- [ ] Security audit completed and all issues fixed
- [ ] No hardcoded testnet addresses or contract IDs
- [ ] NETWORK env var set to 'mainnet'
- [ ] Testnet warning removed from UI
- [ ] Real asset codes and issuers configured
- [ ] Slippage tolerance validated against real DEX conditions

---

## Course Complete — What You've Achieved

### Technical Skills

You can now:
- Build and sign Stellar transactions programmatically
- Issue and manage custom tokens
- Execute DEX trades and path payments
- Write, test, and deploy Soroban smart contracts
- Build full-stack dApps with React and Freighter
- Apply production security practices

### The Vibecoding Skill

More importantly, you've learned **how to learn**:
1. **Describe** what you want in plain English
2. **Understand** what Claude Code generates — read it, don't just copy it
3. **Verify** the logic and security before deploying
4. **Iterate** to improve and extend

This approach works for every new blockchain, every new framework, every new technology you encounter. The patterns are the skill.

---

## Glossary for Module 8

| Term | Definition |
|------|-----------|
| Remittance | International money transfer |
| Path payment | Stellar DEX conversion in a single transaction |
| strictSendPayment | Specify exact amount sent; recipient gets converted amount |
| strictReceivePayment | Specify exact amount received; sender pays converted amount |
| Slippage | Price movement between estimate and execution |
| destMin | Minimum amount recipient must receive (slippage protection) |
| Escrow | Held payment released by a trusted third party |
| USDC | USD-pegged stablecoin on Stellar (Circle) |
| Anchor | Institution bridging fiat money and Stellar assets |

---

## Congratulations!

You've completed the Vibecode Blockchain course. You understand Stellar from first principles through production deployment — and you have a portfolio project to show for it.

The blockchain ecosystem is vast and rapidly evolving. With vibecoding as your approach, you can tackle any new protocol, any new SDK, any new challenge. The tools change — the mindset doesn't.

**What's next?**
- Deploy your remittance app to IPFS
- Find a Stellar anchor to integrate real fiat on/off ramps
- Explore the Stellar Ecosystem Proposals (SEPs) for standards
- Join the Stellar developer community on Discord
- Check the Stellar Community Fund for grant opportunities

Happy building.
