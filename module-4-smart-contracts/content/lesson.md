# Module 4: Smart Contracts & Ethereum

## Course: Blockchain for Beginners — Comprehensive Guide

---

## Learning Objectives
By the end of this module, you will:
- Understand what smart contracts are and how they work
- Know why Ethereum was created and how it differs from Bitcoin
- Understand gas fees and the Ethereum Virtual Machine (EVM)
- Recognise the main categories of decentralised applications (dApps)
- Understand the Ethereum ecosystem including Layer 2 scaling solutions

---

## 4.1 What Are Smart Contracts?

### The Vending Machine Analogy

A smart contract is like a vending machine. You insert money, select a product, and the machine automatically dispenses it — no shop assistant needed, no trust required, no possibility of the machine refusing or cheating you. The rules are built into the machine.

A **smart contract** is a program stored on a blockchain that automatically executes when predetermined conditions are met. It's:
- **Self-executing**: No human intervention required
- **Immutable**: Once deployed, code cannot be changed
- **Transparent**: Anyone can read the contract's code
- **Trustless**: Rules are enforced by the blockchain, not by a company

### Traditional Contract vs Smart Contract

| Aspect | Traditional Contract | Smart Contract |
|--------|---------------------|----------------|
| Enforcement | Courts, lawyers | Automatically by code |
| Speed | Days to months | Seconds |
| Cost | High (legal fees) | Low (gas fees) |
| Trust required | Third party (lawyer, court) | None (code is law) |
| Transparency | Private | Public |
| Modification | Possible | Impossible once deployed |

### Simple Example: Escrow

Traditional escrow: Buyer sends money to a lawyer who holds it until seller delivers goods. Takes days. Costs fees. Requires trusting the lawyer.

Smart contract escrow:
```
IF buyer sends £500 AND seller ships (confirmed by tracking oracle)
THEN release £500 to seller
ELSE IF 30 days pass with no shipment
THEN refund £500 to buyer
```

This executes automatically, instantly, for pennies, with zero trust in any human intermediary.

---

## 4.2 Ethereum: The Programmable Blockchain

### Why Ethereum Was Created

Bitcoin has a deliberately limited scripting language — it was designed to do one thing well: transfer value.

**Vitalik Buterin**, a 19-year-old Bitcoin developer, proposed in 2013 that blockchain should be a general-purpose computing platform. He built **Ethereum** — launched in 2015 — to make this vision real.

Ethereum's key innovation: a **Turing-complete** blockchain. A Turing-complete language can compute anything computable. Bitcoin cannot run arbitrary programs; Ethereum can.

### Ethereum vs Bitcoin: Key Differences

| Feature | Bitcoin | Ethereum |
|---------|---------|----------|
| Primary purpose | Digital currency | Programmable blockchain |
| Supply | Fixed at 21M BTC | No hard cap (but low inflation) |
| Block time | ~10 minutes | ~12 seconds |
| Smart contracts | Very limited | Full Turing-complete |
| Consensus | Proof of Work | Proof of Stake (since 2022) |
| Programming language | Bitcoin Script | Solidity, Vyper |
| Customisation | Minimal | Extensive |

### The Ethereum Virtual Machine (EVM)

The **EVM** is a global, decentralised computer — a virtual machine that runs on every Ethereum node simultaneously. When you deploy a smart contract, it runs on the EVM.

Every node in the Ethereum network runs the same EVM, executes the same contracts, and arrives at the same results. This consensus on computation is what makes smart contracts trustworthy.

---

## 4.3 Gas: The Fuel of Ethereum

### What Is Gas?

Every operation on the EVM (adding numbers, storing data, transferring tokens) costs computational resources. **Gas** is the unit measuring this computational work.

Why gas? It prevents infinite loops and spam. Every instruction costs gas, so poorly written or malicious contracts simply run out of gas and stop.

### Gas Price and Gas Limit

- **Gas limit**: Maximum gas you're willing to use for a transaction
- **Gas price**: Amount of ETH you'll pay per unit of gas (in gwei, where 1 gwei = 0.000000001 ETH)
- **Transaction fee**: Gas used × Gas price

```
Simple ETH transfer: 21,000 gas
Gas price: 20 gwei
Fee: 21,000 × 20 gwei = 420,000 gwei = 0.00042 ETH
```

Complex smart contract interactions use much more gas (100,000–500,000+).

### EIP-1559: How Gas Works Today

Since 2021, Ethereum uses a two-part fee system:
- **Base Fee**: Set by the protocol, automatically adjusts to target 50% full blocks. This fee is **burned** (destroyed), making ETH deflationary under high usage.
- **Priority Fee (Tip)**: Optional fee you add to incentivise miners/validators to include your transaction

When the network is congested (during NFT drops, DeFi launches), gas fees can spike dramatically — sometimes costing $50-$200 for a simple transaction. This is Ethereum's primary scalability challenge.

---

## 4.4 Writing Smart Contracts: Solidity Basics

**Solidity** is Ethereum's primary programming language. It's similar to JavaScript and C++.

A simple token contract:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleToken {
    // State variable - stored on blockchain
    mapping(address => uint256) public balances;

    // Constructor - runs once on deployment
    constructor() {
        balances[msg.sender] = 1000; // Creator gets 1000 tokens
    }

    // Function to transfer tokens
    function transfer(address to, uint256 amount) public {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        balances[to] += amount;
    }
}
```

Key concepts:
- **State variables**: Data stored permanently on the blockchain
- **Functions**: Actions the contract can perform
- `msg.sender`: The address calling the function
- `require()`: Conditions that must be true (otherwise transaction reverts)

### Smart Contract Security

Smart contract vulnerabilities have caused billions in losses:
- **Reentrancy attacks**: A contract calls back into itself before finishing (The DAO hack, $60M, 2016)
- **Integer overflow/underflow**: Numbers exceed maximum/minimum values
- **Access control bugs**: Functions that should be restricted are not
- **Oracle manipulation**: Feeding false external data to a contract

**Critical rule**: Smart contracts are immutable. Bugs cannot be patched after deployment. Audits by security firms are essential for high-value contracts.

---

## 4.5 Decentralised Applications (dApps)

A **dApp** is an application that uses smart contracts for its backend logic. The smart contract runs on the blockchain; the frontend (website) can be hosted anywhere.

### dApp Architecture

```
User Interface (Website/App)
        ↓
   Web3 Library (ethers.js / web3.js)
        ↓
   Wallet (MetaMask)
        ↓
   Ethereum Network
        ↓
   Smart Contract
```

### Categories of dApps

**Decentralised Finance (DeFi)**
Financial services without banks. (Covered fully in Module 5)

**NFT Marketplaces**
Buy/sell/trade unique digital assets. Examples: OpenSea, Blur, Foundation

**Decentralised Autonomous Organisations (DAOs)**
Internet-native organisations governed by token holders voting on proposals, with decisions executed automatically by smart contracts.
- Examples: MakerDAO, Uniswap DAO, Gitcoin DAO
- Members vote with governance tokens
- Treasury managed by smart contracts
- No CEO, no board — code governs

**Decentralised Identity**
Self-sovereign identity systems where you control your own credentials:
- ENS (Ethereum Name Service): Human-readable names like "alice.eth" instead of long addresses
- Proof of Humanity: Verifying unique humans on-chain

**Blockchain Gaming (GameFi)**
Games where in-game assets are NFTs (truly owned by players) and game economies use cryptocurrencies.
- Examples: Axie Infinity, Gods Unchained, Star Atlas

**Decentralised Storage**
Files stored across distributed networks rather than centralised servers.
- Examples: IPFS (InterPlanetary File System), Filecoin, Arweave

---

## 4.6 Ethereum Tokens: ERC Standards

Ethereum introduced the concept of **token standards** — agreed-upon interfaces for smart contracts representing tokens.

### ERC-20: Fungible Tokens
The standard for interchangeable tokens (all units are identical and equal in value).
- All DeFi tokens, governance tokens, stablecoins use ERC-20
- Examples: USDC, LINK, UNI, AAVE

Key functions: `transfer()`, `approve()`, `allowance()`, `balanceOf()`

### ERC-721: Non-Fungible Tokens (NFTs)
Each token is unique and has its own ID.
- Digital art, collectibles, game items, real-world asset representation
- Examples: CryptoPunks, Bored Ape Yacht Club, ENS domains

### ERC-1155: Multi-Token Standard
A single contract can manage both fungible and non-fungible tokens.
- Ideal for gaming (a game might have both fungible gold tokens and unique rare items)
- More gas-efficient for batch transfers

---

## 4.7 The Ethereum Ecosystem

### Layer 2 Scaling Solutions

Ethereum's throughput (~30 TPS) is insufficient for mass adoption. Layer 2 solutions process transactions off the main Ethereum chain but inherit its security.

**Optimistic Rollups**
Assume transactions are valid; only compute if challenged.
- Examples: Optimism, Arbitrum
- ~10-100x faster, ~10-100x cheaper than Ethereum mainnet
- 7-day withdrawal period to Ethereum

**ZK-Rollups (Zero-Knowledge)**
Use cryptographic proofs to verify transaction validity without executing them on Ethereum.
- Examples: zkSync, Polygon zkEVM, StarkNet
- Faster finality than Optimistic Rollups
- More complex technology

**Polygon (MATIC)**
A popular sidechain/Layer 2 with its own validators.
- Very low fees (fractions of a cent)
- Widely adopted by games, NFT platforms, DeFi
- Trade-off: Less decentralised than Ethereum mainnet

### The Ethereum Roadmap

Ethereum's ongoing development targets massive scalability improvements:
- **Danksharding**: Massively increasing data availability for Layer 2s
- **Target**: Support 100,000+ TPS via Layer 2s secured by Ethereum
- **Proto-danksharding (EIP-4844)**: Implemented 2024, reduced L2 fees by ~80%

---

## 4.8 MetaMask: Your Gateway to Web3

**MetaMask** is the most widely used browser extension wallet. It connects your browser to Ethereum and compatible blockchains.

### Setting Up MetaMask
1. Install extension from official MetaMask website (verify URL carefully)
2. Create wallet → save seed phrase → confirm seed phrase
3. Your wallet address is displayed (starts with 0x)

### Using MetaMask with dApps
1. Visit a dApp (e.g., Uniswap)
2. Click "Connect Wallet"
3. Select MetaMask
4. MetaMask prompts for permission
5. Interact with dApp — each transaction requires MetaMask confirmation
6. Review gas fees before approving

### MetaMask Security Tips
- Only install from official sources
- Never approve unfamiliar signature requests
- Revoke unused token approvals via tools like Revoke.cash
- Use a hardware wallet with MetaMask for large holdings

---

## Module Summary

- Smart contracts are self-executing programs on the blockchain — code as law
- Ethereum introduced Turing-complete smart contracts, enabling arbitrary applications
- Gas fees pay for computation on the EVM; costs vary with network demand
- dApps use smart contracts for backend logic across DeFi, NFTs, gaming, identity, and DAOs
- ERC-20, ERC-721, and ERC-1155 are the key token standards
- Layer 2 solutions (Optimistic Rollups, ZK-Rollups) dramatically reduce fees and increase speed

---

## Review Questions
1. Explain the vending machine analogy for smart contracts
2. What makes Ethereum "Turing-complete" and why does it matter?
3. What is gas and why does Ethereum require it?
4. What is a DAO and how does it make decisions without traditional management?
5. What is the difference between ERC-20 and ERC-721 tokens?

---

*Next Module: DeFi & NFTs — The New Financial and Creative Frontier*
