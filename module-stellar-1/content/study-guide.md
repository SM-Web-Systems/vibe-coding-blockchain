# Study Guide: Foundations of Stellar and Vibecoding

This study guide is designed for total beginners participating in the **Vibecode Blockchain** course. It covers the fundamental concepts of the Stellar network, the philosophy of "vibecoding" with AI, and the essential tools needed to start building financial applications without prior programming experience.

---

## Section 1: Understanding the Stellar Network

### The Big Picture
Stellar is an open-source, decentralized blockchain network launched in 2014 by Jed McCaleb and Joyce Kim. It is maintained by the **Stellar Development Foundation (SDF)**, a U.S.-based non-profit. Unlike other blockchains that focus on complex smart contracts (Ethereum) or acting as digital gold (Bitcoin), Stellar’s primary mission is **financial inclusion**. It aims to provide equitable access to the global financial system for everyone, including the 1.4 billion "unbanked" adults worldwide.

### Why Stellar is Unique
*   **Speed and Cost:** Transactions settle in 3–5 seconds and cost a fraction of a cent (approx. 0.00001 XLM).
*   **Remittances:** Traditional international transfers take 3–5 days and cost 5–10% in fees. Stellar enables near-instant global transfers.
*   **Built-in Decentralized Exchange (DEX):** The ability to trade any two assets is hard-coded directly into the Stellar protocol.
*   **Stablecoins:** Regulated assets like **USDC** (issued by Circle) run natively on Stellar, allowing for digital dollar payments.
*   **Soroban:** Introduced in 2024, this is Stellar’s smart contract platform, written in Rust and compiled to WebAssembly (WASM).

### Practical Next Step
Visit **Stellar Expert** (stellar.expert) to explore the live network and see real-time transactions and assets being traded globally.

---

## Section 2: Core Blockchain Concepts

### Accounts and Security
Every user on Stellar needs an account, which consists of a **keypair**:
1.  **Public Key:** Your "address." It is safe to share with others so they can send you funds.
2.  **Secret Key:** Your "password." **NEVER share this.** If someone has your secret key, they have total control over your funds.
3.  **Minimum Balance:** Every account currently requires a minimum balance of 1 XLM to exist on the network.

### Lumens (XLM)
**XLM** is the native cryptocurrency of Stellar. It is not intended primarily as an investment, but as the "fuel" for the network. It is used to:
*   Pay transaction fees.
*   Maintain minimum account balances.
*   Open **Trustlines** for other assets.

### Assets and Trustlines
Stellar can handle any type of asset (USDC, Bitcoin, or custom tokens like LoyaltyPoints). 
*   **Assets** are identified by an **Asset Code** and the **Issuer Address**.
*   **Trustlines** are a unique Stellar feature. You must manually "trust" an issuer before you can hold their specific asset. This prevents your account from being spammed with unwanted tokens.

### Anchors
Anchors are the bridge between the traditional banking world and the Stellar network. They take "real-world" money (USD, EUR, etc.), issue a digital token on Stellar, and allow users to redeem those tokens back for cash later.

### Practical Next Step
Use the **Stellar Laboratory** (laboratory.stellar.org) to generate a test keypair. Remember to copy both keys, but label the Secret Key as "PRIVATE."

---

## Section 3: The Philosophy of Vibecoding

### What is Vibecoding?
Coined by AI researcher Andrej Karpathy in 2025, **Vibecoding** is a development style where you describe your goals in plain English and allow an AI (like Claude) to generate the code. You guide the process through conversation rather than writing syntax manually.

### The Core Loop: Prompt → Verify → Iterate
1.  **Prompt:** Describe your goal specifically (e.g., "Create a script to send 10 XLM").
2.  **Verify:** Read the code Claude provides. Does it look right? Does it handle errors? Is the secret key safe?
3.  **Iterate:** Ask for refinements (e.g., "Add a message that confirms when the payment is successful").

### The Verification Imperative
Because blockchain transactions are irreversible, you must never deploy code you don't understand. Your role as a vibecoer is to act as the **verifier** and **architect**, ensuring the AI's output is secure and functional before it touches real money.

### Practical Next Step
When using Claude Code, always ask: "Can you explain what this specific block of code does in plain English?" before running it.

---

## Section 4: Technical Tools

| Tool | Purpose |
| :--- | :--- |
| **Claude Code** | Anthropic’s terminal-based AI assistant that can read, write, and run code in your project. |
| **Node.js** | The environment required to run JavaScript on your computer. |
| **Stellar SDK** | The software library that allows your code to talk to the Stellar network. |
| **Testnet** | A free, "fake" version of the Stellar network for practice. **Mistakes are free here.** |
| **Friendbot** | A tool that gives your Testnet account free "fake" XLM for testing. |
| **Horizon** | The API server that connects your applications to the Stellar network. |

---

## Section 5: Practice Quiz

### Short-Answer Questions
1.  What is the primary mission of the Stellar Development Foundation (SDF)?
2.  How long does a typical Stellar transaction take to settle?
3.  Which key is it safe to share with a friend: the Public Key or the Secret Key?
4.  Why does Stellar require a "Trustline" before you can receive a custom asset?
5.  What is the name of the service that provides free XLM on the Testnet?
6.  Define "Vibecoding" in your own words.
7.  What is an "Anchor" in the Stellar ecosystem?
8.  Which tool would you use to visually inspect every transaction on the Stellar blockchain?
9.  What are the three steps in the "Core Loop" of vibecoding?
10. Why is the "Verification Imperative" especially important in blockchain development?

### Essay Prompts for Deeper Exploration
1.  **Financial Inclusion:** Discuss how Stellar’s low fees and high speed could impact a worker sending a remittance from London to Lagos compared to traditional banking methods.
2.  **The Role of the Human in AI Coding:** If Claude Code can write the entire script for you, why is it still necessary for a human to understand the "Foundations & Mindset" of Stellar?
3.  **The Sandbox Mentality:** Explain the importance of the Testnet. Why is it recommended to "try things and break things" there before moving to the Mainnet?

---

## Section 6: Glossary of Important Terms

| Term | Definition |
| :--- | :--- |
| **Account** | A keypair (public + secret key) with a balance on Stellar. |
| **Anchor** | An institution bridging real-world money to Stellar tokens. |
| **Asset** | Any custom token (USDC, BTC, etc.) issued on the Stellar network. |
| **Claude Code** | Anthropic’s terminal-based AI coding assistant. |
| **DEX** | Decentralized Exchange built into the Stellar protocol for trading assets. |
| **Friendbot** | A service that funds testnet accounts with free XLM. |
| **Horizon** | Stellar’s API server for querying and submitting transactions. |
| **Lumens (XLM)** | Stellar’s native cryptocurrency used for fees and minimum balances. |
| **Operation** | A single action (like a payment) within a Stellar transaction. |
| **Public Key** | Your Stellar address; safe to share with others. |
| **Secret Key** | Your private password; must never be shared. |
| **Soroban** | Stellar’s smart contract platform (Rust/WASM). |
| **Stellar** | An open-source blockchain for fast, cheap global payments. |
| **Testnet** | A test version of Stellar with free fake XLM for developers. |
| **Transaction** | A bundle of one or more operations submitted to the network. |
| **Trustline** | A formal agreement by an account to hold a specific asset from an issuer. |
| **USDC** | A US Dollar stablecoin natively issued on Stellar by Circle. |
| **Vibecoding** | AI-assisted coding via natural language descriptions and conversation. |