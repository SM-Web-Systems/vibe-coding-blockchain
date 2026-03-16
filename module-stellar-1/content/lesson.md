# Module 1: Foundations & Mindset — Stellar Blockchain + Vibecoding

> **Course:** Vibecode Blockchain | **Duration:** 45 minutes | **Level:** Total Beginner

---

## Welcome

You don't need to know how to code to build on a blockchain. That's the entire premise of this course.

Over the next 45 minutes you'll discover what the Stellar blockchain is, why it exists, and how a method called **vibecoding** — using AI to write code from plain-English descriptions — puts real blockchain development within reach of anyone.

By the end of this module you'll have your first Stellar testnet account, funded and visible on the blockchain explorer. No prior coding experience required.

---

## Part 1: What is Stellar?

Stellar is an **open-source, decentralized blockchain network** built specifically for fast, low-cost financial transactions. While Bitcoin is often called "digital gold" and Ethereum is a "world computer," Stellar has one laser-focused mission:

> **Financial inclusion** — giving every person on Earth access to the global financial system, regardless of where they live or whether they have a bank account.

Founded in 2014 by Jed McCaleb and Joyce Kim, Stellar is maintained by the **Stellar Development Foundation (SDF)**, a non-profit organisation based in the United States.

### Why it matters in the real world

**Remittances are broken.** A Nigerian worker in London sending money home to Lagos might wait 3–5 business days and lose 8% in fees. On Stellar, the same transfer settles in **3–5 seconds** for a fraction of a cent (~0.00001 XLM).

**1.4 billion adults are unbanked.** They have no access to formal financial services. Stellar lets anyone with a smartphone hold, send, and receive money using a digital wallet — no bank account needed.

**USDC lives on Stellar.** USD Coin (USDC) — a regulated US dollar stablecoin issued by Circle — is natively supported on Stellar. You can send real dollar value globally at Stellar speed.

**It has a built-in exchange.** Stellar has a decentralised exchange (DEX) baked directly into the protocol. You can trade any two assets on the network without a third-party exchange.

**Smart contracts arrived in 2024.** Stellar added **Soroban**, its smart contract platform (built with Rust, compiled to WebAssembly), enabling programmable financial logic while keeping Stellar's core simplicity.

---

## Part 2: Key Concepts

Before you write a single line of code (or ask AI to write one), you need to understand these five building blocks.

### Accounts

Every participant on Stellar needs an account. An account has two parts:

| Part | What it is | Rule |
|------|-----------|------|
| **Public Key** | Your address — like an email address | ✅ Safe to share |
| **Secret Key** | Your password — proves you own the account | 🚫 NEVER share |

> **Golden Rule:** Lose your secret key = lose your funds. Share your secret key = lose your funds. Treat it like the PIN to your life savings.

Accounts also require a **minimum balance** of 1 XLM to exist on the network.

### Lumens (XLM)

XLM is Stellar's native cryptocurrency. It's not primarily an investment — it's the **fuel** that makes the network run. XLM is used to:
- Pay transaction fees (tiny — fractions of a cent)
- Maintain minimum account balances
- Establish trustlines for other assets

### Assets

Stellar supports **any type of asset**, not just XLM. Assets are custom tokens that anyone can issue. Examples:
- **USDC** — US Dollar stablecoin by Circle
- **BTC** — Bitcoin representation via anchors
- **YourToken** — your own custom loyalty points, community coin, or anything else

Assets are identified by: `AssetCode:IssuerAddress` (e.g. `USDC:GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN`)

### Trustlines

Before you can hold any asset other than XLM, your account must establish a **trustline** — essentially saying "I trust this issuer and agree to hold their asset." This prevents spam tokens from flooding your wallet.

### Anchors

Anchors are **trusted institutions** that connect traditional money to the Stellar network. Think of an anchor like a casino cashier:

1. You hand in real cash (USD, EUR, ZAR)
2. You receive digital chips (Stellar tokens)
3. You use the network
4. You cash chips back to real money

Examples: MoneyGram (USD), Tempo (EUR), multiple African fintech providers.

### Transactions & Operations

A Stellar **transaction** bundles one or more **operations**. Common operations:

| Operation | What it does |
|-----------|-------------|
| Payment | Send XLM or any asset to another account |
| Create Account | Fund a brand-new account |
| Change Trust | Add or remove a trustline |
| Manage Offer | Place a buy/sell order on the DEX |
| Manage Data | Store key-value data on an account |

Transactions settle in **3–5 seconds** and cost ~0.00001 XLM per operation.

---

## Part 3: What is Vibecoding?

> *"There's a new kind of coding I call vibe coding, where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."*
> — Andrej Karpathy, AI researcher, 2025

**Vibecoding** is software development where you describe what you want in plain English, and an AI model like Claude generates the code. You guide the process through conversation rather than writing every line manually.

### The Core Loop: Prompt → Verify → Iterate

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   PROMPT          VERIFY           ITERATE          │
│                                                     │
│  Describe    →   Read &       →   Refine &          │
│  your goal       understand       improve           │
│                  the code                           │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Step 1 — Prompt:** Describe your goal specifically.
> *"Write a JavaScript function using the Stellar SDK that creates a new testnet account, funds it with Friendbot, and returns the public key and secret key."*

**Step 2 — Verify:** Read what Claude generated. Ask yourself:
- Does this do what I described?
- Is the secret key handled safely?
- Does it include error handling?
- Can I explain what each part does?

**Step 3 — Iterate:** Ask for refinements.
> *"This looks good, but add error handling for when Friendbot is unavailable, and log the account balance after creation."*

### Why this matters for blockchain

Blockchain development has historically required expertise in cryptography, consensus mechanisms, smart contract languages (Rust, Solidity), transaction construction, and network-specific APIs. That's a huge barrier to entry.

Vibecoding with Claude Code **democratises** this. You describe *what* you want to accomplish in plain English. Claude handles the syntax. You focus on understanding, verifying, and deploying.

### The Verification Imperative

**Critical rule: Never deploy code you don't understand.**

Blockchain transactions are often **irreversible**. A mistake in a payment function could send funds to the wrong address permanently. Your job as a vibecoer is to:

1. Describe accurately
2. **Understand** what was generated
3. Test on testnet first
4. Verify security (especially secret key handling)
5. Only then deploy to mainnet

---

## Part 4: Your Toolkit

### Claude Code
Anthropic's AI coding assistant that runs in your terminal. Unlike chat-based AI, Claude Code:
- Has direct access to your file system
- Can read, write, and run files
- Maintains context across your entire project
- Understands your codebase holistically

**Install:**
```bash
npm install -g @anthropic-ai/claude-code
claude
```

### Stellar JavaScript SDK
The official library for interacting with Stellar from Node.js.

```bash
npm install @stellar/stellar-sdk
```

### Stellar Testnet
A complete copy of Stellar used for development. Key facts:
- Same behaviour as mainnet
- Free to use — Friendbot provides free testXLM
- **Never use real money on testnet**

Testnet Horizon URL: `https://horizon-testnet.stellar.org`

### Friendbot
A testnet-only service that funds accounts with free XLM.
```
https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY
```

### Stellar Laboratory
Web tool at `laboratory.stellar.org` — visual transaction builder and testnet explorer.

### Stellar Expert
Blockchain explorer at `stellar.expert` — look up any account, transaction, or asset.

---

## Part 5: Your Mindset

### Think in goals, not code
Instead of "how do I write a loop to iterate over transactions," think "I want to see the last 10 transactions on my account." Claude translates goals into code.

### Mistakes are free on testnet
Every mistake on testnet costs nothing. Break things. Try things. Learn.

### The blockchain is transparent
Everything on Stellar is publicly visible. Use Stellar Expert to watch what your code does in real-time. Transparency is a learning tool.

---

## Part 6: Setup — Get on the Blockchain Right Now

### Step 1: Install Node.js
Download from `nodejs.org` (v18 or later).
```bash
node --version  # Should show v18.x.x or higher
```

### Step 2: Create your project
```bash
mkdir stellar-vibecode
cd stellar-vibecode
npm init -y
npm install @stellar/stellar-sdk
```

### Step 3: Install Claude Code
```bash
npm install -g @anthropic-ai/claude-code
```
Get your API key from `console.anthropic.com`, then run `claude`.

### Step 4: Generate your first keypair
Open Claude Code in your project folder and type:
> *"Create a Node.js script that generates a Stellar keypair and prints the public key and secret key to the console. Add a clear warning that the secret key must never be shared."*

Run the generated script. Save your testnet keypair somewhere secure.

### Step 5: Fund with Friendbot
Go to `laboratory.stellar.org` → Account Creator → enter your public key → click **Get Test XLM**.

Or ask Claude Code:
> *"Write a JavaScript function that funds a Stellar testnet account using Friendbot and confirms the account was created by checking its balance."*

### Step 6: View your account
Go to `stellar.expert/explorer/testnet` and enter your public key. You should see your account with **10,000 testXLM**.

🎉 **You're on the Stellar blockchain.**

---

## Module Summary

| Concept | What to remember |
|---------|----------------|
| Stellar | Blockchain for fast, cheap, global payments & financial inclusion |
| XLM | Native currency — fuel for the network, not primarily an investment |
| Assets | Custom tokens anyone can issue |
| Trustlines | Permission required before holding any non-XLM asset |
| Anchors | Bridges between traditional money and Stellar tokens |
| Vibecoding | Describe goal → AI generates code → you verify → iterate |
| Testnet | Free sandbox — always test here first |
| Secret Key | NEVER share — losing it means losing your funds |

---

## What's Next

In **Module 2** you'll send your first real payment on Stellar, explore the built-in DEX, and issue your own custom asset — all vibecoded with Claude Code.
