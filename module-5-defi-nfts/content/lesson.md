# Module 5: DeFi & NFTs

## Course: Blockchain for Beginners — Comprehensive Guide

---

## Learning Objectives
By the end of this module, you will:
- Understand Decentralised Finance (DeFi) and how it replaces traditional financial services
- Know the main DeFi protocols: DEXs, lending, yield farming, stablecoins
- Understand NFTs, how they work, and their legitimate use cases beyond art
- Recognise risks in both DeFi and NFTs
- Understand the "DeFi Summer" of 2020 and the NFT boom of 2021

---

## 5.1 What Is DeFi?

**Decentralised Finance (DeFi)** is a category of financial applications built on blockchain that aim to recreate — and improve upon — traditional financial services without centralised institutions.

### Traditional Finance vs DeFi

| Service | Traditional Finance | DeFi Equivalent |
|---------|--------------------|--------------------|
| Currency exchange | Bank/Forex broker | Decentralised Exchange (DEX) |
| Savings account | Bank | Lending protocol |
| Loans | Bank | Collateralised lending protocol |
| Insurance | Insurance company | Decentralised insurance (Nexus Mutual) |
| Derivatives | Investment bank | Synthetix, dYdX |
| Asset management | Fund manager | Yield aggregators |
| Payments | SWIFT/Visa | Stablecoin transfers |

### The DeFi Stack

DeFi applications are **composable** — like LEGO bricks. One protocol can build on another. This creates a "money LEGO" ecosystem.

```
Application Layer (Yield Aggregators, Portfolio Managers)
Protocol Layer (DEXs, Lending Protocols, Derivatives)
Asset Layer (ERC-20 Tokens, Stablecoins, Wrapped Assets)
Settlement Layer (Ethereum, Layer 2s)
```

### Total Value Locked (TVL)

DeFi's scale is measured by **Total Value Locked** — the total value of assets deposited into DeFi protocols. At its peak (2021), TVL exceeded $180 billion.

---

## 5.2 Decentralised Exchanges (DEXs)

### How Traditional Exchanges Work (Order Books)

A centralised exchange (like the London Stock Exchange) uses an **order book** — a list of buyers and sellers and the prices they're willing to trade at. A buyer and seller are matched when their prices agree.

This requires constant market makers (professionals providing liquidity) and a central system to manage the order book.

### Automated Market Makers (AMMs)

Most DeFi DEXs use **Automated Market Makers** — a different model that replaces the order book with a smart contract holding reserves of two tokens.

**Uniswap** pioneered this. Its formula:

```
x × y = k

Where:
x = reserve of Token A
y = reserve of Token B
k = constant product (never changes)
```

**Example:**
A pool has 100 ETH and 200,000 USDC (k = 20,000,000).

You want to buy ETH with USDC:
- Add 2,000 USDC → pool now has 202,000 USDC
- To maintain k: 20,000,000 / 202,000 = 99.009... ETH remaining
- You receive: 100 - 99.009 = 0.99 ETH
- Effective price: ~$2,020 per ETH (vs market price of $2,000 — this difference is **slippage**)

Larger trades cause more slippage. Larger pools cause less slippage.

### Liquidity Providers (LPs)

Who puts the tokens into these pools? **Liquidity providers** — regular users who deposit equal values of two tokens into a pool and earn a percentage of every trade that goes through.

- Uniswap v3: 0.05%, 0.3%, or 1% fee per trade (depending on pool)
- Fees accrue to LPs proportional to their share of the pool

**Impermanent Loss**: A risk for LPs. If the price ratio of the two tokens changes significantly, LPs end up worse off than simply holding the tokens. The loss is "impermanent" because it disappears if prices return to original ratio — but it often doesn't.

### Major DEXs

| DEX | Chain | Volume (2023) | Key Feature |
|-----|-------|-------|-------------|
| Uniswap | Ethereum + L2 | ~$700B | Pioneer, concentrated liquidity |
| Curve | Ethereum + L2 | ~$400B | Optimised for stablecoin swaps |
| dYdX | Own chain | ~$1T | Perpetual futures trading |
| PancakeSwap | BNB Chain | ~$200B | Low fees |

---

## 5.3 Lending and Borrowing

### How DeFi Lending Works

Platforms like **Aave** and **Compound** allow:
- **Lenders**: Deposit tokens to earn interest (automatically calculated per block)
- **Borrowers**: Take loans by providing collateral

**Crucially: DeFi loans are over-collateralised.** You must deposit more than you borrow.

**Example:**
- Deposit 1 ETH worth $3,000 as collateral
- Borrow up to 75% of collateral value = $2,250 in USDC
- Pay variable interest (e.g., 3% APY)

Why borrow instead of selling? If you believe ETH will rise, you can access liquidity without selling your ETH exposure.

### Liquidation

If the value of your collateral falls below a threshold (the **liquidation threshold**), your position is automatically liquidated — a smart contract sells your collateral to repay the loan.

```
Collateral: 1 ETH @ $3,000
Loan: $2,250 USDC
Liquidation threshold: 80% LTV

ETH drops to $2,600:
LTV = $2,250 / $2,600 = 86.5% → LIQUIDATED
```

Liquidators receive a bonus (liquidation penalty) for performing this service.

### Flash Loans

One of DeFi's most innovative features: **uncollateralised loans** that must be borrowed AND repaid within a single transaction block.

If repayment fails, the entire transaction is reversed as if the loan never happened. Zero risk to the protocol.

Use cases:
- Arbitrage across DEXs (borrow → trade → profit → repay, all in one transaction)
- Collateral swaps (replace one loan's collateral with another in one step)
- Self-liquidation

---

## 5.4 Yield Farming and Liquidity Mining

### What Is Yield Farming?

**Yield farming** is the practice of moving funds between DeFi protocols to maximise returns. It typically involves:
1. Providing liquidity to a DEX → earn trading fees + governance tokens
2. Staking those governance tokens → earn more rewards
3. Reinvesting rewards into new positions

### Liquidity Mining

Many protocols bootstrap adoption by distributing their governance tokens to users. In 2020, **Compound** launched this model — paying COMP tokens to both lenders and borrowers. This triggered "DeFi Summer."

**APY vs APR:**
- APR: Annual Percentage Rate (simple interest, no compounding)
- APY: Annual Percentage Yield (compound interest)
- During DeFi Summer, some farms advertised 1,000%+ APY — but this was unsustainable as token prices collapsed

### Risks in DeFi

| Risk | Description | Example |
|------|-------------|---------|
| Smart contract bugs | Code vulnerabilities exploited | Wormhole hack ($325M, 2022) |
| Oracle manipulation | Price feed manipulation | Euler Finance hack ($197M, 2023) |
| Rug pulls | Developers drain liquidity and disappear | Countless cases |
| Impermanent loss | LP losses from price divergence | Consistent LP challenge |
| Regulatory risk | Governments may restrict DeFi | Tornado Cash sanctions (2022) |
| Liquidation | Collateral drops below threshold | Common in volatile markets |
| Composability risk | One protocol's failure cascades | LUNA/UST collapse ($40B, 2022) |

---

## 5.5 What Are NFTs?

### Non-Fungible vs Fungible

**Fungible**: Interchangeable. One £10 note = another £10 note. One Bitcoin = another Bitcoin.

**Non-fungible**: Unique. One Mona Lisa ≠ another Mona Lisa. Non-Fungible Tokens apply this concept to digital assets.

An **NFT** is a unique digital token on a blockchain that certifies ownership and authenticity of a specific digital (or physical) asset. The token contains:
- Unique token ID
- Owner's address
- Metadata (title, description, file location)
- Transaction history

### What Does "Owning" an NFT Mean?

Critically: the NFT record on the blockchain proves you own the token. The actual image/file is usually stored separately (on IPFS or a centralised server). You don't "own" the image in a copyright sense — just the token.

This distinction is important. If the server hosting the image goes offline, your NFT may become an empty pointer.

### How NFTs Are Created (Minting)

"Minting" is the process of creating an NFT:
1. Creator uploads artwork to IPFS or storage
2. A smart contract (ERC-721) is deployed with metadata pointing to the file
3. The creator (or a minting function) calls the contract to create the token
4. Token is assigned to the minter's wallet
5. The token can now be listed for sale

---

## 5.6 NFT Use Cases

### Digital Art and Collectibles

The NFT boom of 2021 made headlines. Key moments:
- **Beeple's "Everydays"**: Sold at Christie's for $69.3 million (March 2021)
- **CryptoPunks**: 10,000 algorithmically generated pixel characters; some sold for millions
- **Bored Ape Yacht Club**: 10,000 ape images with real-world membership benefits; peak price ~$400,000 each

The NFT art market was largely speculative and has since collapsed significantly from 2021 peaks.

### Gaming: True Digital Ownership

NFTs enable in-game items that players truly own, can sell, and can use across compatible games.

Before NFTs: You spend £500 on in-game skins; the game shuts down → everything gone.
With NFTs: Items are on-chain; you own them regardless of the game company's status.

Examples: Gods Unchained (cards), Sorare (football cards), Parallel (sci-fi card game)

### Music and Royalties

NFTs allow musicians to:
- Sell direct to fans without label intermediaries
- Embed automatic royalty splits in smart contracts (creator receives % of every secondary sale)
- Create tiered fan experiences

Examples: Royal.io (music royalty shares), Sound.xyz (limited-edition tracks)

### Real-World Asset Tokenisation

NFTs representing physical assets:
- Real estate titles
- Luxury goods (watches, wine, art) with provenance tracking
- Carbon credits
- Legal documents and contracts

### Identity and Credentials

- Academic degrees as verifiable NFTs
- Event tickets (eliminates fake tickets, enables verified resale)
- Proof of attendance (POAPs — Proof of Attendance Protocol)
- Professional certifications

### Domain Names

- ENS (Ethereum Name Service): "alice.eth" resolves to a wallet address
- Unstoppable Domains: Censorship-resistant websites (.crypto, .nft)

---

## 5.7 The NFT Market: Boom and Reality Check

### The 2021 Boom
Monthly NFT trading volume peaked at ~$17 billion in January 2022. Every project was "the next CryptoPunks." Celebrities, brands, and ordinary people rushed in.

### The Bust
By 2023, 95%+ of NFTs had lost virtually all value. Many were obvious cash grabs. The speculative bubble deflated.

### What Remains
Genuine utility-driven NFTs survived and grew:
- Gaming items with actual utility
- Real-world asset tokenisation
- Identity/credential applications
- Event ticketing
- Music royalties

The lesson: NFTs are a technology, not an investment category. The technology is sound; many specific applications were speculative.

---

## Module Summary

- DeFi recreates financial services using smart contracts — DEXs, lending, derivatives, insurance
- AMMs use mathematical formulas (x×y=k) instead of order books
- DeFi is open, permissionless, and composable — but carries smart contract, liquidation, and rug pull risks
- NFTs prove unique digital ownership on-chain using ERC-721 tokens
- NFT use cases extend far beyond art: gaming, music, real estate, identity, credentials
- The 2021 NFT boom was largely speculative; genuine utility-driven applications persist

---

## Review Questions
1. How does an Automated Market Maker differ from a traditional order book exchange?
2. What is a flash loan and why does it require no collateral?
3. Explain "impermanent loss" for a liquidity provider
4. What does "owning" an NFT actually mean — what do you and don't you own?
5. Name three NFT use cases beyond digital art and explain the value they provide

---

*Next Module: Enterprise Blockchain & Real-World Use Cases*
