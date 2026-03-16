# Vibecode Blockchain: Module 3 — Custom Assets & Token Creation on Stellar

## Course Context
Module 3 of the "Vibecode Blockchain" course. Students have already set up their environment (Module 1) and sent their first XLM payment (Module 2). Now they'll issue their own custom asset on Stellar — no smart contract required. This is one of Stellar's most powerful and underappreciated features.

---

## Part 1: Assets on Stellar — A Unique Superpower

### Why Stellar Asset Issuance is Special
On Ethereum, creating a token requires deploying a smart contract (ERC-20), paying gas fees, and writing/auditing Solidity code. On Stellar, **anyone can issue an asset in minutes with zero smart contract code** — it's built directly into the protocol.

This makes Stellar ideal for:
- Loyalty points and reward tokens
- Stablecoins (like USDC)
- Tokenized real-world assets (property, commodities)
- Community currencies
- Corporate shares and securities
- Remittance corridors (e.g., AfriToken, EuroAnchor)

### How Stellar Assets Work
Every asset on Stellar is identified by two pieces of information:
1. **Asset Code** — a 1-12 character alphanumeric name (e.g., MYTOKEN, AFRI, USD)
2. **Issuer Public Key** — the Stellar address of whoever created the asset

Two assets with the same code but different issuers are completely different assets. USDC from Circle is different from USDC from any other issuer.

---

## Part 2: The Asset Issuance Architecture

### Three Accounts You Need
To properly issue an asset on Stellar, best practice requires three account types:

**1. Issuing Account (Cold Wallet)**
- The account that actually creates/mints tokens
- Its public key becomes part of the asset's identity
- Should be kept offline (cold storage) after initial setup
- Has very limited operations — only issues tokens to the distribution account

**2. Distribution Account (Hot Wallet)**
- Receives tokens from the issuer
- Distributes tokens to end users
- Handles day-to-day operations
- If compromised, you can freeze distribution but protect the issuer key

**3. User Accounts**
- Must establish a trustline to the asset before receiving it
- After establishing trustline, can receive, hold, and send the asset

### Why This Architecture?
Separating issuer from distributor limits the blast radius if your distributor key is compromised. The issuer key — which controls total supply — stays safe. This is standard practice followed by USDC, StellarX, and other serious projects.

---

## Part 3: Trustlines — How Users Opt Into Assets

### What is a Trustline?
A trustline is an explicit opt-in that says: "I trust this issuer's asset and agree to hold it." Without a trustline, your account cannot receive a custom asset — even if someone tries to send it to you.

### Why Trustlines Exist
Trustlines prevent:
- Spam tokens flooding your wallet
- Malicious tokens appearing in your balance
- Unsolicited airdrops affecting account state

### Creating a Trustline — Vibecoded
**Prompt Claude Code:**
> "Write a Node.js script that establishes a trustline for a custom Stellar asset. It should take a user's secret key, an asset code, and an issuer public key as parameters. Build a changeTrust operation with maximum trust limit, sign with the user's secret key using Networks.TESTNET, and submit to Horizon testnet. Confirm success by loading the account and showing all asset balances."

**Key parameters for changeTrust:**
- `asset` — the Asset object (new Asset('MYTOKEN', issuerPublicKey))
- `limit` — maximum amount the account agrees to hold ("922337203685.4775807" = effectively unlimited)

### The Trustline Lifecycle
1. User runs changeTrust to establish trustline (locks 0.5 XLM as reserve)
2. Issuer/distributor can now send tokens to user
3. User can send/receive the asset freely
4. User can run changeTrust with limit "0" to remove trustline and recover XLM reserve

---

## Part 4: Issuing Your Own Token — Step by Step

### Step 1: Create the Issuing and Distribution Accounts
**Vibecoding prompt:**
> "Write a Node.js script that generates an issuing keypair and a distribution keypair for a Stellar asset. Fund both accounts on testnet using Friendbot. Save both keypairs to separate JSON files: issuer-account.json and distribution-account.json. Display a warning to keep both secret keys secure, especially the issuer key."

### Step 2: Set Up the Distribution Account's Trustline
The distribution account must establish a trustline to receive tokens from the issuer.

**Vibecoding prompt:**
> "Write a Node.js function that establishes a trustline from the distribution account to the issuing account for a given asset code. Take distribution secret key, issuer public key, and asset code as parameters. Use Networks.TESTNET."

### Step 3: Issue Tokens (Mint)
The issuing account sends tokens to the distribution account. This is how new tokens enter circulation — the issuer account can create them from nothing, up to the trust limit.

**Vibecoding prompt:**
> "Write a Node.js function called mintTokens that: takes an issuer secret key, distribution public key, asset code, and amount as parameters. Creates a payment operation from the issuer to the distribution account for the specified custom asset amount. Signs with Networks.TESTNET and submits to Horizon testnet."

### Step 4: Distribute to Users
The distribution account sends tokens to users who have established trustlines.

**Vibecoding prompt:**
> "Write a Node.js function called distributeTokens that takes a distribution secret key, recipient public key, asset code, issuer public key, and amount. Verifies the recipient has a trustline for the asset before sending. Sends the custom asset payment. Returns transaction hash."

### Step 5: Verify on Stellar Expert
After issuance, view your token at:
`stellar.expert/explorer/testnet/asset/ASSETCODE-ISSUER_PUBLIC_KEY`

This shows: total supply, number of holders, trust count, DEX offers.

---

## Part 5: Asset Flags and Controls

### What Are Asset Flags?
When you issue an asset, you can set flags that control how it behaves. These are set on the issuing account using the setOptions operation.

### Key Flags

**Authorization Required (AUTH_REQUIRED)**
Users must be explicitly approved by the issuer before their trustline activates. Useful for regulated securities — you can KYC users before allowing them to hold your token.

**Authorization Revocable (AUTH_REVOCABLE)**
The issuer can freeze individual accounts — preventing them from transacting with the asset. Used for compliance (sanctions, court orders). USDC uses this.

**Authorization Immutable (AUTH_IMMUTABLE)**
Once set, no flags can ever be changed. Signals that the asset rules are permanent. Used to signal trust to users.

**Clawback Enabled (CLAWBACK_ENABLED)**
The issuer can claw back tokens from any holder — useful for regulated assets where reversal of fraudulent transactions is legally required.

---

## Part 6: The Stellar DEX — Trading Your Token

### Built-In Exchange
Every Stellar asset is automatically tradeable on Stellar's built-in decentralized exchange (DEX). You don't need to list your token anywhere — it's live the moment it exists.

### Creating a DEX Offer
**Vibecoding prompt:**
> "Write a Node.js script that creates a sell offer on the Stellar testnet DEX: sell 100 MYTOKEN for 1 XLM each. Take distribution secret key, asset code, issuer public key as parameters. Use the manageSellOffer operation. After submission, show how to view the offer on Stellar Expert."

### Path Payments
Stellar's most powerful feature — pay in one asset, receiver gets a different asset, Stellar handles the conversion automatically using DEX liquidity.

Example: Send USD, receiver gets EUR, Stellar finds the best conversion path. This is how Stellar powers cross-currency remittances.

---

## Part 7: Real-World Token Use Cases

### Loyalty Points System
**Scenario:** A coffee shop gives customers loyalty tokens redeemable for free drinks.

- Issue BREW tokens on Stellar
- Give 1 BREW per R10 spent
- Users accumulate BREW in their Stellar wallets
- Redeem BREW for drinks at the counter

**Vibecoding the full system:**
> "Create a Node.js loyalty token system for a coffee shop called BrewCoin (BREW). Include: an issuing script that mints 1,000,000 BREW tokens; a customer onboarding script that creates a user account and establishes a BREW trustline; an award function that sends BREW to a customer account; and a redeem function that sends BREW back from customer to the shop."

### Community Currency
A neighbourhood, DAO, or cooperative can issue a community currency circulating locally, denominated in local value.

### Tokenized Assets
A property company could issue PROPTOKEN where 1 token = 1/1000th share of a building, enabling fractional ownership tradeable on the Stellar DEX.

---

## Part 8: Security Best Practices for Token Issuers

### Protecting the Issuer Key
If the issuer key is compromised:
- Someone can mint unlimited tokens
- This destroys your token's value
- Recovery is nearly impossible

Best practices:
- Generate the issuer keypair on an air-gapped computer
- Store on hardware wallet or encrypted USB
- Never put the issuer secret key in any server code
- After initial setup, the issuer key should rarely be used

### Setting Maximum Supply
After minting your initial supply, lock the issuer account permanently:

**Vibecoding prompt:**
> "Write a Node.js script that locks the issuing account to prevent future token minting. Use setOptions to set masterWeight to 0 on the issuer account. Add a very clear warning: this action is IRREVERSIBLE — the issuer account can never be used again after this."

---

## Module Summary

| Concept | Key Fact |
|---------|----------|
| Asset ID | Code + Issuer Public Key (both required to identify uniquely) |
| No Smart Contract | Token issuance is built into the Stellar protocol |
| Trustline | Required before receiving any non-XLM asset |
| Issuer Account | Controls supply — keep this key ultra-secure |
| Distribution Account | Day-to-day operations — separate from issuer |
| Asset Flags | AUTH_REQUIRED, AUTH_REVOCABLE, AUTH_IMMUTABLE, CLAWBACK |
| DEX | Every asset is automatically tradeable on Stellar's built-in exchange |
| Path Payments | Send one asset, receiver gets another — Stellar handles conversion |
| Lock Supply | Set masterWeight=0 on issuer to cap total supply permanently |

---

## Glossary for Module 3

| Term | Definition |
|------|-----------|
| Asset Code | 1-12 character alphanumeric name for a custom token |
| Issuer | The Stellar account that creates/mints an asset |
| Distributor | Secondary account that distributes tokens to users |
| Trustline | An account's opt-in to hold a specific asset |
| changeTrust | The Stellar operation to create or remove a trustline |
| manageSellOffer | Operation to place a sell order on the Stellar DEX |
| Path Payment | Multi-hop payment that converts assets along the way |
| AUTH_REQUIRED | Flag requiring issuer approval before trustlines activate |
| AUTH_REVOCABLE | Flag allowing issuer to freeze individual accounts |
| AUTH_IMMUTABLE | Flag permanently locking an asset's control settings |
| CLAWBACK_ENABLED | Flag allowing issuer to retrieve tokens from any holder |
| setOptions | Stellar operation for account configuration and flags |
| masterWeight | The weight of the account's own signature (set to 0 to lock) |
| Cold Wallet | Keypair kept offline for security (issuer) |
| Hot Wallet | Keypair used for day-to-day operations (distributor) |
