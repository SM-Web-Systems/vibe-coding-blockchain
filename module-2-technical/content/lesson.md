# Module 2: Technical Foundations of Blockchain

## Course: Blockchain for Beginners — Comprehensive Guide

---

## Learning Objectives
By the end of this module, you will:
- Understand cryptographic hashing and why it underpins blockchain security
- Know how digital signatures work and why they prove ownership
- Understand distributed ledger technology and why it matters
- Explain the main consensus mechanisms (Proof of Work, Proof of Stake, and others)
- Describe the full lifecycle of a blockchain transaction

---

## 2.1 Cryptography: The Foundation of Trust

Blockchain security rests on **cryptography** — the science of securing information using mathematics. You don't need to be a mathematician, but understanding the basics unlocks everything else.

### What Is a Hash?

A **hash function** takes any input — a word, a document, an entire film — and produces a fixed-length output called a **hash** (or digest). Think of it as a fingerprint.

Properties of a cryptographic hash:
- **Deterministic**: The same input always produces the same hash
- **Fast to compute**: Instant to calculate
- **One-way**: You cannot reverse-engineer the input from the hash
- **Avalanche effect**: Changing even one character completely changes the hash
- **Collision-resistant**: Two different inputs almost never produce the same hash

### Example: SHA-256 (Used by Bitcoin)

```
Input:  "Hello, Blockchain!"
Hash:   a3f1c9b2e4d7...  (64 hexadecimal characters)

Input:  "Hello, Blockchain?"   ← one character changed
Hash:   f72e8b3c1a9d...  (completely different)
```

This avalanche effect is why you can't secretly alter a block — even the tiniest change produces a wildly different hash, immediately detectable by the entire network.

### How Hashes Chain Blocks Together

Each block contains the hash of the previous block. Visually:

```
Block 1                Block 2                Block 3
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│ Data        │       │ Data        │       │ Data        │
│ Hash: A1B2  │──────▶│ Prev: A1B2  │──────▶│ Prev: C3D4  │
│             │       │ Hash: C3D4  │       │ Hash: E5F6  │
└─────────────┘       └─────────────┘       └─────────────┘
```

If you altered Block 1, its hash changes. Block 2 would reference a hash that no longer exists. Block 3 would similarly break. The entire chain after the altered block becomes invalid — instantly detectable.

---

## 2.2 Digital Signatures: Proving Identity Without Revealing Secrets

### The Problem of Identity Online

How do you prove you authorised a transaction without sharing a password? Digital signatures solve this using **asymmetric cryptography** (also called public-key cryptography).

### Public and Private Keys

Every blockchain participant has a key pair:

- **Private Key**: A secret number, known only to you. Used to sign transactions. Like a PIN you never share.
- **Public Key**: Derived mathematically from the private key. Shared openly. Like your bank account number.
- **Wallet Address**: A hashed version of your public key. What others use to send you funds.

The mathematical relationship is one-way: you can derive the public key from the private key, but not vice versa. This is the foundation of security.

### How a Digital Signature Works

**Signing a transaction:**
1. You create a transaction: "Send 1 BTC to Alice"
2. Your wallet hashes this transaction
3. The hash is encrypted with your **private key** → this is your **digital signature**
4. The signed transaction is broadcast to the network

**Verifying the transaction:**
1. The network receives the signed transaction
2. Using your **public key**, they decrypt the signature to get the hash
3. They independently hash the transaction data
4. If both hashes match → the signature is valid → you authorised this
5. If they don't match → the transaction is rejected

No one needs to know your private key. They only need your public key to verify. This is genius: **you prove you know a secret without revealing the secret.**

### Key Security Rule
**NEVER share your private key.** Anyone with your private key controls your blockchain assets completely and permanently. There is no "forgot password" — the private key IS the proof of ownership.

---

## 2.3 The Merkle Tree: Efficient Data Verification

Inside each block, transactions are organised using a **Merkle Tree** (invented by Ralph Merkle in 1979).

```
                    Root Hash
                   /          \
           Hash(AB)            Hash(CD)
           /      \            /      \
        Hash(A)  Hash(B)   Hash(C)  Hash(D)
          |        |         |        |
         Tx A    Tx B      Tx C    Tx D
```

The **Merkle Root** (top of the tree) represents all transactions in the block. If any single transaction changes, its hash changes, propagating up and changing the Merkle Root — immediately detectable.

**Benefit**: You can verify whether a specific transaction is in a block without downloading the entire block — just the relevant "branch" of the tree. This enables lightweight nodes (like mobile wallets) to verify transactions efficiently.

---

## 2.4 Distributed Ledger Technology (DLT)

### What Makes It Distributed?

A **node** is any computer participating in the blockchain network. Each node holds a complete copy of the entire blockchain. There is no central server — the network IS the server.

Types of nodes:
- **Full Nodes**: Store the complete blockchain history, validate all transactions
- **Light Nodes (SPV)**: Store only block headers, rely on full nodes for verification
- **Mining/Validator Nodes**: Participate in creating new blocks (explained in consensus section)

### Why Distribution Matters

| Property | Centralised Database | Blockchain |
|----------|---------------------|------------|
| Single point of failure | Yes | No |
| Censorship resistance | Low | High |
| Downtime | Possible | Near-zero |
| Data modification by owner | Possible | Impossible |
| Transparency | Low | High |

When no single party controls the database, no single party can corrupt, censor, or shut it down. This is the core value proposition.

### The Byzantine Generals Problem

A classic thought experiment illustrates the core challenge of distributed systems:

Imagine several Byzantine army generals surrounding a city. They must agree to attack simultaneously to succeed. But some generals might be traitors sending false messages. How do loyal generals reach reliable consensus despite potential traitors?

This is the distributed consensus problem. Blockchain solves it through consensus mechanisms.

---

## 2.5 Consensus Mechanisms

**Consensus** is how all nodes agree on which transactions are valid and the correct state of the blockchain — without trusting each other.

### Proof of Work (PoW) — Used by Bitcoin

**The Process:**
1. Transactions are broadcast to the network
2. Specialised nodes called **miners** compete to create the next block
3. Each miner must solve a mathematical puzzle: find a number (called a **nonce**) such that, when combined with the block data, the resulting hash begins with a certain number of zeros
4. This puzzle requires trillions of guesses — pure computational brute force
5. The first miner to solve it broadcasts the new block
6. Other nodes verify the solution (fast) and add the block to their chain
7. The winning miner receives newly created cryptocurrency as a **block reward** plus transaction fees

**Example of the puzzle:**
```
Find a nonce where: SHA256(block_data + nonce) starts with "0000..."

Attempt 1: SHA256(data + 1)     = a7f3... ❌
Attempt 2: SHA256(data + 2)     = 3b9c... ❌
...
Attempt 4,293,847: SHA256(data + 4293847) = 0000a3f... ✓
```

**Security**: Altering a past block requires redoing the proof of work for that block AND every subsequent block, all while competing against the rest of the network. With enough participants, this is computationally impossible.

**Criticism**: PoW uses enormous amounts of electricity. Bitcoin's energy consumption rivals that of medium-sized countries.

### Proof of Stake (PoS) — Used by Ethereum (post-2022)

Instead of energy-intensive computation, validators **stake** (lock up) cryptocurrency as collateral. The right to create the next block is allocated proportionally to stake size (with randomness to prevent monopoly).

**The Process:**
1. Validators lock up ETH as stake (minimum 32 ETH on Ethereum)
2. The protocol randomly selects a validator to propose the next block (weighted by stake size)
3. Other validators attest (vote) that the block is valid
4. The block is finalised; validators earn rewards
5. If a validator cheats, their stake is **slashed** (destroyed) — a strong financial deterrent

**Advantages over PoW:**
- ~99.95% less energy consumption
- Faster transaction finality
- Lower barrier to participation (no specialised hardware)

**Criticism:** Critics argue PoS favours the wealthy (more stake = more influence), potentially leading to centralisation over time.

### Other Consensus Mechanisms

| Mechanism | How It Works | Used By | Best For |
|-----------|-------------|---------|----------|
| Delegated PoS (DPoS) | Token holders vote for a small number of delegates who validate | EOS, TRON | High throughput |
| Proof of Authority (PoA) | Trusted, identified validators | Private/consortium chains | Enterprise |
| Proof of History (PoH) | Cryptographic timestamps prove event order | Solana | Speed |
| Proof of Space (PoSpace) | Disk space as the resource | Chia | Energy efficiency |
| Practical Byzantine Fault Tolerance (PBFT) | Voting rounds among known validators | Hyperledger | Permissioned systems |

---

## 2.6 The Full Transaction Lifecycle

Let's trace a complete transaction from initiation to confirmation:

**Scenario**: Alice sends 0.5 BTC to Bob

**Step 1: Transaction Creation**
- Alice's wallet constructs a transaction: inputs (where the BTC comes from), outputs (Bob's address and amount), and change address
- The wallet signs the transaction with Alice's private key

**Step 2: Broadcast**
- The signed transaction is sent to Alice's node
- That node validates basic rules (does Alice have sufficient funds? Is the signature valid?)
- The valid transaction is propagated to neighbouring nodes (gossip protocol)
- Within seconds, the transaction is known across the global network

**Step 3: Mempool**
- Unconfirmed transactions sit in the **mempool** (memory pool) on every node
- Miners/validators select transactions from the mempool, typically prioritising those with higher fees

**Step 4: Block Creation & Consensus**
- A miner/validator gathers transactions, creates a block, performs proof of work/stake
- The valid block is broadcast to the network
- Other nodes validate and add it to their blockchain

**Step 5: Confirmation**
- The transaction is now "confirmed" once — it's in a block
- Each subsequent block added on top is another confirmation
- For large Bitcoin transactions, 6 confirmations (~60 minutes) is standard practice

**Step 6: Finality**
- After sufficient confirmations, reversing the transaction requires rewriting the chain from that point — computationally infeasible against an honest majority network

---

## 2.7 Forks: When Blockchains Split

### Soft Fork
A backward-compatible protocol change. Old nodes can still participate; they just won't validate new-format transactions. New rules are stricter subsets of old rules.
Example: Bitcoin's SegWit upgrade (2017)

### Hard Fork
A non-backward-compatible change. The chain splits into two — nodes that upgrade follow one chain, those that don't follow the other. Both chains share history up to the fork point but diverge afterwards.
Example: Bitcoin Cash forked from Bitcoin in 2017 over a block size debate

---

## 2.8 Key Technical Terms Glossary

| Term | Definition |
|------|-----------|
| **SHA-256** | The hash function used by Bitcoin |
| **Nonce** | A number miners vary to find a valid hash |
| **Mempool** | Pool of unconfirmed transactions waiting to be included in a block |
| **Block Reward** | Newly minted cryptocurrency given to miners/validators for creating a block |
| **Difficulty** | How hard the PoW puzzle is; adjusts automatically |
| **Halving** | Bitcoin's block reward is halved every 210,000 blocks (~4 years) |
| **51% Attack** | If one entity controls >50% of mining power, they can manipulate the chain |
| **Finality** | The point at which a transaction is considered irreversible |
| **Fork** | A change to blockchain protocol rules |
| **Merkle Root** | The top hash in a Merkle Tree, representing all transactions in a block |

---

## Module Summary

- Cryptographic hashing creates immutable chain links — changing any data breaks the chain
- Public/private key pairs enable trustless identity verification and transaction signing
- Merkle Trees allow efficient transaction verification without downloading entire blocks
- Distributed nodes eliminate single points of failure and censorship
- Consensus mechanisms (PoW, PoS, and others) allow strangers to agree on truth
- Transactions go through creation → broadcast → mempool → block → confirmation → finality

---

## Review Questions
1. What are the four key properties of a cryptographic hash function?
2. Explain how a digital signature proves identity without revealing a secret
3. What is the "avalanche effect" and why is it important for blockchain security?
4. Compare Proof of Work and Proof of Stake — what does each use as the scarce resource?
5. Trace the journey of a transaction from creation to confirmed finality

---

*Next Module: Bitcoin & Cryptocurrencies — The First Blockchain Application*
