# Vibecode Blockchain: Module 1 — Foundations & Mindset (Stellar Edition)

## Course Overview
This is Module 1 of an 8-module, 10-hour beginner course called "Vibecode Blockchain." The course teaches total beginners how to build on the Stellar blockchain using AI-assisted coding (vibecoding) with Claude Code. No prior programming or blockchain experience is required.

---

## Part 1: What is Stellar?

### The Big Picture
Stellar is an open-source, decentralized blockchain network designed specifically for fast, low-cost financial transactions. Unlike Ethereum (which focuses on general-purpose smart contracts) or Bitcoin (which focuses on being digital gold), Stellar's primary mission is **financial inclusion** — giving every person on Earth access to the global financial system, regardless of where they live or whether they have a bank account.

Founded in 2014 by Jed McCaleb (co-founder of Ripple) and Joyce Kim, Stellar is maintained by the **Stellar Development Foundation (SDF)**, a non-profit organization based in the United States. The SDF's mission is to create equitable access to the global financial system.

### Why Stellar Matters

**1. Remittances and Cross-Border Payments**
Traditional international money transfers are slow (3-5 business days) and expensive (fees of 5-10%). A Nigerian worker in London sending money home to Lagos might lose 8% to fees. On Stellar, the same transfer settles in 3-5 seconds for a fraction of a cent.

**2. Financial Inclusion**
1.4 billion adults globally are "unbanked" — they have no access to formal financial services. Stellar allows anyone with a smartphone to hold, send, and receive money using digital wallets, without needing a bank account.

**3. USDC on Stellar**
USD Coin (USDC) — a regulated US dollar stablecoin — is natively issued on Stellar by Circle. This means you can send real dollar value globally with Stellar's speed and low cost.

**4. Built-in DEX**
Stellar has a decentralized exchange (DEX) built directly into the protocol. You can trade any two assets on the network without a third-party exchange.

**5. Soroban Smart Contracts**
Stellar added Soroban, its smart contract platform, in 2024. Written in Rust and compiled to WebAssembly (WASM), Soroban enables programmable financial logic while keeping Stellar's core simplicity.

---

## Part 2: Key Concepts on Stellar

### Accounts
Every participant on Stellar needs an **account**. An account consists of:
- A **public key** (your address — share this with others to receive funds)
- A **secret key** (your password — NEVER share this)
- A **minimum balance** of 1 XLM (currently)

Creating an account is called "funding" it. On testnet, you use a service called **Friendbot** to get free test XLM.

### Lumens (XLM)
**XLM** (Lumens) is Stellar's native cryptocurrency. Every account needs a small amount of XLM to:
- Pay transaction fees (tiny — fractions of a cent)
- Maintain minimum account balances
- Establish trustlines for other assets

XLM is NOT primarily an investment asset. It's the fuel that makes the network run.

### Assets
Stellar supports **any type of asset**, not just XLM. Assets are custom tokens issued by anyone on the network. Examples:
- USDC (US Dollar stablecoin by Circle)
- BTC (Bitcoin representation by various anchors)
- Your own custom token (e.g., LoyaltyPoints, CompanyCoin, AfriToken)

Assets are identified by: **Asset Code + Issuer Address** (e.g., USDC:GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN)

### Trustlines
Before you can hold any asset other than XLM, your account must establish a **trustline** — essentially saying "I trust this issuer and agree to hold their asset." This prevents spam assets from flooding your wallet.

### Transactions
A Stellar transaction bundles one or more **operations**. Common operations include:
- **Payment** — send XLM or any asset to another account
- **Create Account** — fund a new account
- **Change Trust** — add or remove a trustline
- **Manage Offer** — place a buy/sell order on the DEX
- **Manage Data** — store key-value data on an account

Transactions on Stellar settle in **3-5 seconds** and cost approximately **0.00001 XLM** per operation.

### Anchors
**Anchors** are trusted institutions that connect traditional money to the Stellar network. An anchor:
1. Takes your real-world money (e.g., USD, EUR, ZAR)
2. Issues a matching digital token on Stellar
3. Redeems tokens back to real-world money

Think of anchors like a casino cashier: you hand in cash, get chips (tokens), play the game (use Stellar), then cash out chips back to dollars. Examples: MoneyGram, Tempo (Euro anchor), multiple African fintech anchors.

### Stellar Laboratory
**Stellar Laboratory** (laboratory.stellar.org) is a web-based developer tool that lets you:
- Generate keypairs
- Build and submit transactions visually
- Inspect accounts and transactions
- Test on testnet without writing any code

It's the perfect starting point before you begin vibecoding.

### Stellar Expert
**Stellar Expert** (stellar.expert) is the main blockchain explorer for Stellar. Like Etherscan for Ethereum, it lets you look up any account, transaction, or asset on the network.

---

## Part 3: What is Vibecoding?

### Definition
**Vibecoding** is a style of software development where you describe what you want in plain English (or any language), and an AI model like Claude generates the code for you. You guide the process through conversation rather than writing every line manually.

The term was coined by AI researcher Andrej Karpathy in 2025: *"There's a new kind of coding I call vibe coding, where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."*

### The Core Loop: Prompt → Verify → Iterate

**Step 1: Prompt**
Describe what you want. Be specific about your goal, context, and constraints.
> "Write a JavaScript function using the Stellar SDK that creates a new testnet account, funds it with Friendbot, and returns the public key and secret key."

**Step 2: Verify**
Read and understand what Claude generated. Ask yourself:
- Does this do what I described?
- Are there any security risks (e.g., is the secret key being exposed)?
- Does it handle errors?
- Can I explain what each section does?

**Step 3: Iterate**
Ask Claude to refine:
> "This looks good, but add error handling for when Friendbot is unavailable, and log the account balance after creation."

Repeat until the code meets your needs.

### Why This Matters for Blockchain
Blockchain development has historically required expertise in:
- Cryptography fundamentals
- Consensus mechanisms
- Smart contract languages (Rust, Solidity)
- Transaction construction and signing
- Network-specific APIs and SDKs

Vibecoding with Claude Code democratizes this. You can describe *what* you want to accomplish on Stellar in plain English, and Claude handles the technical syntax — while you focus on understanding and verifying the output.

### The Verification Imperative
**Critical rule**: Never deploy code you don't understand. Blockchain transactions are often irreversible. A mistake in a payment function could send funds to the wrong address permanently. Your job as a vibecoer is not to write code — it's to:
1. Describe accurately
2. Understand what was generated
3. Test on testnet first
4. Verify security (especially secret key handling)
5. Only then deploy to mainnet

---

## Part 4: Tools You'll Use

### Claude Code
**Claude Code** is Anthropic's AI-powered coding assistant that runs in your terminal. Unlike chat-based AI tools, Claude Code:
- Has access to your actual file system
- Can read, write, and modify files
- Runs commands on your behalf
- Maintains context across a whole project
- Understands your entire codebase

For this course, Claude Code is your primary development tool. You'll describe what you want to build, and Claude Code will generate, test, and help you understand the code.

**Installation:**
```bash
npm install -g @anthropic-ai/claude-code
claude
```

### Stellar JavaScript SDK
The official Stellar SDK for JavaScript/Node.js. It provides everything needed to:
- Create and manage accounts
- Build and submit transactions
- Interact with the Stellar network

```bash
npm install @stellar/stellar-sdk
```

### Stellar Testnet
Stellar's **testnet** is a complete copy of the Stellar network used for development and testing. Key facts:
- Fully functional — same behavior as mainnet
- Free to use — Friendbot provides free testXLM
- Resets periodically (data is not permanent)
- Never use real money on testnet

**Testnet Horizon URL:** https://horizon-testnet.stellar.org

### Friendbot
A testnet-only service that funds accounts with free XLM for testing.
```
https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY
```

### Stellar Laboratory
Web tool at laboratory.stellar.org for visual transaction building and testing.

---

## Part 5: Your Mindset as a Beginner Vibecoer

### You Don't Need to Be a Programmer
This course is for total beginners. You do not need to:
- Know JavaScript, Rust, or any programming language
- Understand cryptography
- Have prior blockchain experience

What you DO need:
- Curiosity and willingness to experiment
- Ability to read and describe what you want
- Patience to iterate and verify
- Willingness to test before trusting

### Mistakes Are Free on Testnet
Every mistake on testnet costs nothing. Encourage yourself to try things, break things, and learn from errors. The testnet is your sandbox.

### Think in Goals, Not Code
Instead of thinking "how do I write a loop to iterate over transactions," think "I want to see the last 10 transactions on my account." Claude translates your goals into code. Your job is to know what you want.

### The Blockchain Is Transparent
Everything on the Stellar blockchain is publicly visible. You can inspect any account, any transaction, any asset. This transparency is a feature — use Stellar Expert to explore the network and understand what's happening.

---

## Part 6: Setup Instructions

### Step 1: Install Node.js
Download and install Node.js (v18 or later) from nodejs.org.
```bash
node --version  # Should show v18.x.x or higher
```

### Step 2: Install Claude Code
```bash
npm install -g @anthropic-ai/claude-code
```
You'll need an Anthropic API key from console.anthropic.com.

### Step 3: Create Your Project Folder
```bash
mkdir stellar-vibecode
cd stellar-vibecode
npm init -y
npm install @stellar/stellar-sdk
```

### Step 4: Generate Your First Keypair
Open Claude Code in your project folder and prompt:
> "Create a Node.js script that generates a Stellar keypair and prints the public key and secret key to the console. Add a clear warning that the secret key must never be shared."

Run the generated script and save your testnet keypair securely.

### Step 5: Fund with Friendbot
Open Stellar Laboratory (laboratory.stellar.org), go to "Account Creator", enter your public key, and click "Get Test XLM."

Alternatively, prompt Claude Code:
> "Write a JavaScript function that funds a Stellar testnet account using Friendbot and confirms the account was created by checking its balance."

### Step 6: View Your Account on Stellar Expert
Go to stellar.expert/explorer/testnet and enter your public key. You should see your new account with 10,000 testXLM.

Congratulations — you're on the Stellar blockchain!

---

## Summary: Key Takeaways from Module 1

1. **Stellar** is a blockchain built for fast, cheap, global payments and financial inclusion
2. **XLM** (Lumens) is the native currency used to pay fees and maintain accounts
3. **Assets** are custom tokens anyone can issue on Stellar
4. **Anchors** bridge traditional money to Stellar tokens
5. **Vibecoding** = describe your goal → Claude generates code → you verify → iterate
6. **Always test on testnet first** — mistakes are free there
7. **Claude Code** is your AI coding partner — it reads files, writes code, and runs commands
8. **Never share your secret key** — this is the most important security rule in blockchain

---

## Glossary

| Term | Definition |
|------|-----------|
| Stellar | Open-source blockchain for fast, cheap global payments |
| XLM / Lumens | Stellar's native cryptocurrency |
| Account | A keypair (public + secret key) with a balance on Stellar |
| Public Key | Your address — safe to share |
| Secret Key | Your password — NEVER share |
| Asset | Any custom token issued on the Stellar network |
| Trustline | Permission to hold a specific asset |
| Transaction | A bundle of operations submitted to the network |
| Operation | A single action within a transaction |
| Anchor | Institution bridging real-world money to Stellar tokens |
| DEX | Decentralized Exchange built into Stellar protocol |
| Testnet | Test version of Stellar with free fake XLM |
| Friendbot | Service that funds testnet accounts with free XLM |
| Horizon | Stellar's API server for querying and submitting transactions |
| Soroban | Stellar's smart contract platform (Rust/WASM) |
| SDF | Stellar Development Foundation — the non-profit maintaining Stellar |
| Vibecoding | AI-assisted coding via natural language descriptions |
| Claude Code | Anthropic's terminal-based AI coding assistant |
| Prompt → Verify → Iterate | The core vibecoding workflow loop |
| USDC | US Dollar stablecoin natively issued on Stellar by Circle |
