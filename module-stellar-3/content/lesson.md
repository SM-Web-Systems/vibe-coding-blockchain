# Module 3: Custom Assets & Token Creation

> **Course:** Vibecode Blockchain | **Duration:** 90 minutes | **Level:** Beginner

---

## Welcome

One of Stellar's most powerful — and underappreciated — features is that **anyone can issue a custom asset in minutes, with no smart contract, no gas fees, and no code expertise required.**

On Ethereum, creating a token means deploying a Solidity smart contract. On Stellar, token issuance is a first-class feature of the protocol itself. You describe what you want, Claude Code writes the scripts, and you have your own token running on a real blockchain.

In this module you'll vibecode a complete token issuance system — from creating the issuing account to distributing tokens to users.

---

## Part 1: How Stellar Assets Work

Every Stellar asset has exactly two identifiers:

| Identifier | Description | Example |
|-----------|-------------|---------|
| **Asset Code** | 1-12 alphanumeric characters | `BREW`, `AFRI`, `MYTOKEN` |
| **Issuer Public Key** | The Stellar address that created it | `GABC...XYZ` |

Both together form the full asset identity. `USDC` from Circle is a completely different asset from `USDC` from anyone else — the issuer public key is what makes them distinct.

---

## Part 2: The Three-Account Architecture

Best practice for token issuance uses three account types:

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   ISSUING ACCOUNT          DISTRIBUTION ACCOUNT            │
│   (Cold Wallet)            (Hot Wallet)                    │
│                                                             │
│   • Mints new tokens  ──→  • Receives from issuer          │
│   • Controls supply        • Sends to users                │
│   • Kept OFFLINE           • Day-to-day operations         │
│   • Public key = asset ID  • Can be replaced if            │
│                              compromised                    │
│                                                             │
│                   ↓ distribute ↓                           │
│                                                             │
│   USER ACCOUNTS (must establish trustline first)           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Why separate issuer from distributor?** If your distribution server is hacked, the attacker only gets the distribution key — not the issuer key that controls total token supply. You can replace the distributor; you cannot undo unlimited minting from a compromised issuer.

---

## Part 3: Trustlines — The Opt-In System

Before an account can receive any custom asset, it must create a **trustline** — explicitly declaring "I trust this issuer's asset and agree to hold it."

### Why trustlines exist
- Prevent spam tokens from appearing in your wallet
- Stop malicious airdrops from affecting your account state
- Give users control over what assets they hold

### Creating a trustline — vibecoded

**Prompt Claude Code:**
> *"Write a Node.js script that establishes a trustline for a custom Stellar asset. Take a user's secret key, asset code, and issuer public key as parameters. Build a changeTrust operation with maximum trust limit, sign with Networks.TESTNET, and submit to Horizon testnet. Confirm success by loading the account and showing all balances."*

**Verify in the generated code:**
- Operation is `Operation.changeTrust()`
- Asset is `new Asset('MYTOKEN', issuerPublicKey)`
- Limit is `"922337203685.4775807"` (max, or a specific cap)
- Network is `Networks.TESTNET`

### Trustline economics
Establishing a trustline locks **0.5 XLM** as a minimum balance reserve. This reserve is returned when the trustline is removed.

---

## Part 4: Step-by-Step Token Issuance

### Step 1 — Create issuing and distribution accounts

**Prompt:**
> *"Write a Node.js script that generates an issuing keypair and a distribution keypair for a Stellar asset. Fund both on testnet with Friendbot. Save to issuer-account.json and distribution-account.json. Add a strong warning to keep the issuer secret key secure."*

### Step 2 — Distribution account establishes trustline

**Prompt:**
> *"Write a Node.js function that establishes a trustline from the distribution account to the issuing account for a given asset code. Take distribution secret key, issuer public key, and asset code as parameters."*

### Step 3 — Mint tokens (issuer → distributor)

**Prompt:**
> *"Write a Node.js function called mintTokens that takes issuer secret key, distribution public key, asset code, and amount. Creates a payment from issuer to distributor for the custom asset. The issuer creates tokens from nothing — up to the trust limit. Signs with Networks.TESTNET."*

### Step 4 — Distribute to users

**Prompt:**
> *"Write a Node.js function called distributeTokens that takes distribution secret key, recipient public key, asset code, issuer public key, and amount. Check the recipient has a trustline first. Send the custom asset. Return transaction hash."*

### Step 5 — Verify on Stellar Expert

View your token at:
```
stellar.expert/explorer/testnet/asset/YOURTOKEN-ISSUER_PUBLIC_KEY
```

You'll see: total supply, number of holders, active trustlines, DEX offers.

---

## Part 5: Asset Flags — Control & Compliance

You can set flags on your issuing account to control how your asset behaves:

| Flag | What it does | When to use |
|------|-------------|-------------|
| `AUTH_REQUIRED` | Users need issuer approval before trustline activates | Regulated securities, KYC |
| `AUTH_REVOCABLE` | Issuer can freeze individual accounts | Compliance, sanctions |
| `AUTH_IMMUTABLE` | No flags can ever be changed | Signals permanent, trustless rules |
| `CLAWBACK_ENABLED` | Issuer can retrieve tokens from any holder | Regulated financial instruments |

**Vibecoding flags:**
> *"Write a Node.js script that sets AUTH_REQUIRED and AUTH_REVOCABLE flags on an issuing account using the setOptions operation with setFlags. Explain in comments what each flag does and when you'd use it in a real project."*

---

## Part 6: The Built-In DEX

Every Stellar asset is instantly tradeable on Stellar's built-in DEX — no listing required.

### Create a sell offer

**Prompt:**
> *"Write a Node.js script that creates a sell offer on the Stellar testnet DEX: sell 100 MYTOKEN for 1 XLM each. Take distribution secret key, asset code, issuer public key as parameters. Use the manageSellOffer operation."*

### Path payments

Stellar's most powerful feature: send one asset, receiver gets a different asset, Stellar finds the best exchange path automatically through DEX liquidity.

```
You send → XLM → Stellar DEX → EUR → Receiver gets EUR
```

No FX broker. No intermediary. Settles in 5 seconds.

---

## Part 7: Real-World Project — BrewCoin Loyalty System

Build a complete loyalty token for a coffee shop.

**Prompt:**
> *"Create a Node.js loyalty token system called BrewCoin (BREW). Include:*
> *1. An issuing script that mints 1,000,000 BREW tokens*
> *2. A customer onboarding script that creates a user account and BREW trustline*
> *3. An award function that sends BREW when a customer makes a purchase*
> *4. A redeem function that accepts BREW back from the customer*
> *Show how to track each customer's balance."*

**Architecture:**
```
Shop Issues 1M BREW → Shop Distribution Account
Customer buys coffee → Award 10 BREW → Customer Wallet
Customer redeems → Send 50 BREW back → Shop Collection Account
```

This is a production-grade pattern — the same architecture used by airline miles, bank rewards, and fintech loyalty programs.

---

## Part 8: Locking the Supply

After minting your initial token supply, permanently lock the issuer account:

**Prompt:**
> *"Write a Node.js script that locks the issuing account to prevent any future token minting. Use setOptions to set the masterWeight to 0 on the issuer account. Add a very clear warning: this action is COMPLETELY IRREVERSIBLE."*

Setting `masterWeight: 0` means the issuer account can never sign another transaction. No more minting. Ever. This is how you credibly commit to a fixed token supply — important for building user trust.

---

## Module Summary

| Concept | Rule |
|---------|------|
| Asset identity | Code + Issuer Public Key — both needed |
| No smart contract | Token issuance is native to Stellar protocol |
| Trustline | Required before receiving any custom asset |
| Issuer key | Keep offline — it controls your entire supply |
| Distribution key | Day-to-day use — separate from issuer |
| DEX | Every asset instantly tradeable — no listing process |
| Lock supply | `masterWeight: 0` = permanently fixed supply |

---

## What's Next

**Module 4** introduces the Stellar DEX in depth — building a simple trading bot, implementing path payments for cross-currency remittances, and creating liquidity pools using vibecoding.
