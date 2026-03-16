# Module 3: Bitcoin & Cryptocurrencies

## Course: Blockchain for Beginners — Comprehensive Guide

---

## Learning Objectives
By the end of this module, you will:
- Understand Bitcoin's architecture and how transactions work in practice
- Know how to use a cryptocurrency wallet
- Understand mining, block rewards, and Bitcoin's supply mechanics
- Understand the broader cryptocurrency ecosystem (altcoins, stablecoins)
- Make informed decisions about cryptocurrency risk and security

---

## 3.1 Bitcoin: The Original Blockchain Application

Bitcoin was the first cryptocurrency and remains the largest by market capitalisation. It serves one core purpose: **transferring value between people without a middleman**.

### Bitcoin vs Traditional Money

| Property | Traditional Money (£/$) | Bitcoin |
|----------|------------------------|---------|
| Issued by | Central bank | Mathematical protocol |
| Supply control | Government/central bank | Fixed at 21 million BTC |
| Inflation | Can be printed | Predictably decreasing new supply |
| Transfer time | 1-5 business days | 10-60 minutes |
| Transfer fees | £10-£50 international | Variable, often £0.50-£5 |
| Hours of operation | Banking hours | 24/7/365 |
| Censorship | Account can be frozen | No authority to freeze |
| Reversibility | Chargebacks possible | Irreversible |

### What Gives Bitcoin Value?
Bitcoin's value comes from:
- **Scarcity**: Only 21 million will ever exist (like gold, there's a finite supply)
- **Network effect**: Millions of users, merchants, and exchanges accept it
- **Security**: The Bitcoin network is the most secure computer network in history
- **Utility**: It solves a real problem — borderless, permissionless value transfer
- **Trust**: 15+ years of continuous operation without being hacked

---

## 3.2 How Bitcoin Transactions Work

### Unspent Transaction Outputs (UTXOs)

Bitcoin doesn't use account balances like a bank. Instead, it uses **UTXOs** — Unspent Transaction Outputs.

Think of Bitcoin like physical cash. If you have a £20 note and want to pay £7, you hand over the £20 and receive £13 in change. You don't "split" the £20 — you spend it entirely and receive change.

```
Alice receives 1 BTC (this is a UTXO)

Alice wants to send 0.3 BTC to Bob:
- Input: 1.0 BTC UTXO (Alice's)
- Output 1: 0.3 BTC → Bob
- Output 2: 0.699 BTC → Alice (change)
- Fee: 0.001 BTC → Miner

Now Bob has a new 0.3 BTC UTXO
Now Alice has a new 0.699 BTC UTXO
```

Your "Bitcoin balance" is the sum of all UTXOs associated with your wallet addresses.

### Transaction Fees

Fees are not fixed — they're set by the market. When the network is busy (mempool is full), users bid higher fees to get their transactions included in the next block. When quiet, fees drop.

Fee is typically expressed as **satoshis per byte** (1 BTC = 100,000,000 satoshis). Wallets usually calculate appropriate fees automatically.

### Transaction Confirmations

Once your transaction is in a block, it has 1 confirmation. Each subsequent block adds another. The standard recommendation:

| Value | Confirmations Recommended | Wait Time |
|-------|--------------------------|-----------|
| Small (coffee) | 0-1 | Instant–10 min |
| Medium (laptop) | 3 | ~30 min |
| Large (car) | 6 | ~60 min |
| Very large | 12+ | ~2 hours |

---

## 3.3 Bitcoin Wallets

A wallet doesn't actually store your Bitcoin — **Bitcoin always lives on the blockchain**. What a wallet stores is your **private key** — the cryptographic proof that you can spend the Bitcoin associated with your address.

### Types of Wallets

**Hot Wallets (Connected to Internet)**

| Type | Examples | Security | Convenience |
|------|---------|---------|-------------|
| Mobile wallet | Trust Wallet, Coinbase Wallet | Medium | High |
| Desktop wallet | Electrum, Exodus | Medium | High |
| Web/Exchange | Coinbase, Kraken | Lower | Highest |
| Browser extension | MetaMask | Medium | High |

**Cold Wallets (Offline)**

| Type | Examples | Security | Convenience |
|------|---------|---------|-------------|
| Hardware wallet | Ledger, Trezor | Very High | Medium |
| Paper wallet | Self-generated | High (if done right) | Low |
| Air-gapped device | Dedicated offline computer | Highest | Low |

**General Rule**: Small amounts for daily use → hot wallet. Large savings → hardware wallet.

### The Seed Phrase (Recovery Phrase)

When you create a wallet, you're given a **seed phrase** — 12 or 24 random words such as:

```
witch collapse practice feed shame open
despair creek road again ice least
```

This seed phrase can regenerate ALL your private keys on any compatible wallet. It IS your wallet.

**Golden Rules:**
- Write it on paper (never digital — no photos, no cloud storage)
- Store in multiple secure physical locations
- Never share with anyone — ever
- If someone has your seed phrase, they have all your funds

### Wallet Addresses

Your wallet can generate an unlimited number of receiving addresses — all controlled by the same private key. Best practice is to use a new address for each transaction for privacy.

Bitcoin addresses look like: `1A1zP1eP5QGefi2DMPTfTL5SLmv7Divf` (Legacy)
Or: `bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq` (Native SegWit)

---

## 3.4 Bitcoin Mining

### What Is Mining?

Mining is the process by which new transactions are verified and added to the blockchain, and new Bitcoin is created.

Miners are computers (specialised hardware called **ASICs**) that:
1. Collect unconfirmed transactions from the mempool
2. Assemble them into a candidate block
3. Repeatedly hash the block with different nonce values until the hash meets the difficulty target
4. Broadcast the winning block to earn the block reward

### The Block Reward and Halving

When a miner successfully mines a block, they receive:
- **Block Subsidy**: Newly created Bitcoin (currently 3.125 BTC as of 2024)
- **Transaction Fees**: All fees from transactions included in the block

**The Halving**: Every 210,000 blocks (~4 years), the block subsidy is cut in half:

| Year | Block Reward |
|------|-------------|
| 2009 | 50 BTC |
| 2012 | 25 BTC |
| 2016 | 12.5 BTC |
| 2020 | 6.25 BTC |
| 2024 | 3.125 BTC |
| 2028 | 1.5625 BTC |
| ~2140 | ~0 BTC (all 21M mined) |

After all Bitcoin is mined, miners will be supported solely by transaction fees.

### Mining Difficulty Adjustment

Every 2,016 blocks (~2 weeks), Bitcoin automatically adjusts how hard the mining puzzle is:
- If blocks are being found too fast → difficulty increases
- If blocks are being found too slow → difficulty decreases

This self-regulation ensures blocks are always found approximately every **10 minutes**, regardless of how much computing power is on the network.

### Mining Pools

Solo mining is like buying one lottery ticket. Your odds of winning a block reward alone are tiny. Most miners join **mining pools** — groups that combine computing power and share rewards proportionally.

---

## 3.5 Bitcoin's Supply Economics

### Deflationary Design

Bitcoin is designed to be **deflationary**:
- Fixed maximum supply: 21 million BTC
- Decreasing new supply via halving
- Lost Bitcoin (forgotten wallets) reduces circulating supply

Contrast with fiat currencies, which central banks can print in unlimited quantities (inflation).

### Satoshis: Bitcoin's Smallest Unit

1 BTC = 100,000,000 satoshis (sats)

You don't need to buy a whole Bitcoin. You can own 0.00001 BTC (1,000 sats) — currently worth a few pounds.

---

## 3.6 The Cryptocurrency Ecosystem

Bitcoin opened the door. Thousands of other cryptocurrencies (altcoins) followed, each attempting to solve different problems.

### Major Categories

**Layer 1 Blockchains (Competitors/Alternatives to Bitcoin)**

| Cryptocurrency | Purpose | Key Feature |
|---------------|---------|-------------|
| Ethereum (ETH) | Programmable money | Smart contracts |
| Solana (SOL) | High-speed transactions | 65,000 TPS |
| Cardano (ADA) | Academic research-driven | Peer-reviewed |
| Avalanche (AVAX) | Multiple chains | Sub-second finality |
| Polkadot (DOT) | Blockchain interoperability | Parachain architecture |

**Stablecoins (Price-Stable Cryptocurrencies)**

Stablecoins maintain a stable value (usually pegged 1:1 to a fiat currency). They solve cryptocurrency's volatility problem for payments and DeFi.

| Type | Examples | How Stability Is Maintained |
|------|---------|----------------------------|
| Fiat-backed | USDC, USDT, BUSD | Reserves of actual dollars held |
| Crypto-backed | DAI | Over-collateralised with crypto |
| Algorithmic | (Various) | Supply adjusted by algorithm |

⚠️ Algorithmic stablecoins have famously failed (Terra/LUNA collapse, 2022 — $40B wiped out).

**Utility Tokens**
- Used to access services on specific platforms
- Examples: Chainlink (LINK) for oracle data, Filecoin (FIL) for storage

**Governance Tokens**
- Give holders voting rights over protocol decisions
- Examples: UNI (Uniswap), COMP (Compound)

---

## 3.7 Buying, Selling, and Storing Cryptocurrency

### Centralised Exchanges (CEXs)
Traditional company-run exchanges. Fast, easy, KYC-required.
- Examples: Coinbase, Kraken, Binance, Gemini
- Pros: User-friendly, customer support, fiat on/off ramps
- Cons: You don't hold your keys ("not your keys, not your coins"), can be hacked, accounts can be frozen

### Decentralised Exchanges (DEXs)
Smart contract-powered exchanges. No company, no KYC.
- Examples: Uniswap, dYdX, Curve
- Pros: Self-custody, permissionless, no intermediary
- Cons: No support, more complex, gas fees required

### Key Security Practices
1. Use hardware wallets for significant holdings
2. Enable two-factor authentication (2FA) on exchanges
3. Never keep large amounts on exchanges long-term
4. Use unique email/password for crypto accounts
5. Be paranoid about phishing — always verify URLs manually
6. Never share seed phrases or private keys with anyone

---

## 3.8 Bitcoin's Limitations and Criticisms

### Scalability
Bitcoin processes ~7 transactions per second. Visa processes ~24,000. Bitcoin is not suitable for everyday small purchases at this rate. **The Lightning Network** (a Layer 2 solution) addresses this by enabling instant, low-fee Bitcoin payments.

### Energy Consumption
Bitcoin mining uses enormous amounts of electricity. Estimates suggest it consumes as much energy as some countries. Proponents argue much of this comes from renewable energy and that it secures a valuable global financial network.

### Volatility
Bitcoin's price has swung from under $1 (2010) to ~$69,000 (2021) and back to ~$16,000 (2022), then to over $100,000 (2024). This makes it a poor medium of exchange for ordinary commerce.

### Environmental Impact
Beyond energy, the hardware (ASICs) has a short lifespan and contributes to electronic waste.

### Regulatory Uncertainty
Governments are still developing regulations. Tax treatment varies by country. Some nations have banned it; others have made it legal tender (El Salvador, 2021).

---

## Module Summary

- Bitcoin uses UTXOs (not account balances) to track ownership
- Wallets store private keys, not Bitcoin itself — seed phrases are the master key
- Mining is competitive puzzle-solving that validates transactions and creates new Bitcoin
- The 21 million supply cap and halving create deflationary economics
- The broader ecosystem includes altcoins, stablecoins, utility tokens, and governance tokens
- Security best practices: hardware wallets, seed phrase protection, 2FA, self-custody

---

## Review Questions
1. What is a UTXO and how does it differ from a traditional bank balance?
2. What is the difference between a hot wallet and a cold wallet?
3. Why does Bitcoin have a fixed supply, and how does the halving reinforce this?
4. What is a seed phrase and why must it be protected with extreme care?
5. Compare centralised and decentralised exchanges — when would you use each?

---

*Next Module: Smart Contracts & Ethereum — Programmable Blockchain*
