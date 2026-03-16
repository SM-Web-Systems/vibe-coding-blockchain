# Module 4: The Stellar DEX & Cross-Border Payments

> **Course:** Vibecode Blockchain | **Duration:** 90 minutes | **Level:** Beginner

---

## Welcome

Stellar has a fully functional decentralised exchange baked directly into the protocol. No smart contracts. No gas fees for liquidity provision. No third-party protocol risk. Every asset you've created in previous modules is already tradeable on it.

In this module you'll vibecode a trading bot, execute cross-currency path payments, and build a simple remittance application — the kind of thing that could let a South African expat send money home from the UK in 5 seconds for pennies.

---

## Part 1: The Stellar DEX

Unlike Uniswap (AMM on Ethereum), the Stellar DEX uses a classic **order book** model — limit orders, bids, asks, and spreads — but settles everything in 3–5 seconds.

| Feature | Stellar DEX | Typical DEX |
|---------|-------------|------------|
| Settlement | 3–5 seconds | Minutes+ |
| Model | Order book | AMM |
| Infrastructure | Built into protocol | Smart contracts |
| Smart contract risk | None | High |
| Fee to add liquidity | None | Gas fees |

Every asset on Stellar — including the tokens you issued in Module 3 — is automatically listed. There's no application process.

---

## Part 2: Placing & Managing Offers

### Sell offer

**Prompt Claude Code:**
> *"Write a Node.js function called createSellOffer that places a sell offer on the Stellar testnet DEX. Parameters: seller secret key, selling asset code, selling issuer, buying asset (default XLM), sell amount, and price per unit in XLM. Use manageSellOffer. Return the offer ID from the result."*

**Verify:**
- Price is a ratio `{n: numerator, d: denominator}` — e.g. `{n:1, d:100}` = 0.01 XLM per token
- `offerId: 0` creates new; existing ID modifies/cancels
- Network is testnet

### Buy offer

**Prompt Claude Code:**
> *"Write a Node.js function called createBuyOffer that places a buy offer: I want to buy exactly X amount of ASSET, paying up to Y XLM each. Use manageBuyOffer."*

### Cancel an offer

**Prompt Claude Code:**
> *"Write a Node.js function called cancelOffer that cancels an open DEX offer. Take account secret key and offer ID. Submit manageSellOffer with the same offerId but amount='0'."*

### View your open offers

**Prompt Claude Code:**
> *"Write a Node.js function that fetches all open offers for a Stellar account from testnet Horizon. For each offer show: offer ID, selling asset, buying asset, amount, price, and a Stellar Expert link."*

---

## Part 3: Path Payments — Cross-Currency in One Transaction

A **path payment** converts one asset into another in a single atomic transaction. Stellar searches for the best route through the DEX order books automatically.

```
Sender sends GBP → [GBP/XLM] → XLM → [XLM/ZAR] → Receiver gets ZAR
```

One transaction. One fee. Five seconds. No FX broker.

### pathPaymentStrictSend — you control the send amount

**Prompt Claude Code:**
> *"Write a Node.js function called pathPaymentSend that: takes sender secret key, receiver public key, send asset (code+issuer or XLM), send amount, receive asset, minimum receive amount; fetches the best path from Horizon /paths/strict-send; executes pathPaymentStrictSend; returns amounts sent and received."*

### pathPaymentStrictReceive — receiver controls their amount

**Prompt Claude Code:**
> *"Write a Node.js function called pathPaymentReceive that guarantees the receiver gets an exact amount of their asset. Use pathPaymentStrictReceive. Find the path from Horizon automatically."*

### Finding paths first

**Prompt Claude Code:**
> *"Write a Node.js function called findPaymentPaths that queries Horizon /paths/strict-send to find conversion options. For each path show: intermediate assets, estimated receive amount, and implied exchange rate."*

---

## Part 4: Reading the DEX

### Order book

**Prompt Claude Code:**
> *"Write a Node.js function called getOrderBook that fetches the DEX order book for an asset pair on testnet. Show: top 5 bids, top 5 asks, spread, and mid price."*

### Trade history

**Prompt Claude Code:**
> *"Write a Node.js function that fetches the last 20 trades for an asset pair on the Stellar testnet DEX. For each trade: timestamp, price, base amount, counter amount, buy or sell."*

---

## Part 5: Build a Market Making Bot

A market maker provides liquidity by placing both buy and sell offers around the current mid-price, earning the spread when both sides fill.

**Strategy:**
1. Get current mid-price from order book
2. Cancel old offers
3. Place buy offer 1% below mid
4. Place sell offer 1% above mid
5. Wait 30 seconds → repeat

**Prompt Claude Code:**
> *"Create a Node.js market making bot called stellar-bot.js. Config: trading pair (MYTOKEN/XLM), account secret key, order size. Each cycle: fetch mid-price, cancel existing offers, place buy 1% below and sell 1% above, log all actions with timestamps, wait 30 seconds. Use setInterval."*

**What to verify:**
- Horizon URL is testnet only
- Old offers cancelled before placing new ones
- Bot doesn't crash on a single API error
- Secret key loaded from file, not hardcoded

---

## Part 6: Remittance Application

**Scenario:** Expat in London sends money home to Johannesburg.

```
Expat → GBP tokens → Path Payment (GBP→XLM→ZAR) → ZAR tokens → Home recipient
         (UK anchor)                                  (SA anchor)
```

**Prompt Claude Code:**
> *"Create a Node.js remittance simulation on Stellar testnet. Include:*
> *1. Function to mint test GBP tokens (simulating anchor deposit)*
> *2. Function to find best GBP→ZAR path via Stellar DEX*
> *3. Function to execute path payment with 2% slippage tolerance*
> *4. Receipt showing: amount sent, amount received, exchange rate, total fees*
> *Create your own test GBP and ZAR tokens on testnet."*

This is the exact architecture used by MoneyGram, Tempo, and other Stellar anchors for real cross-border payments today.

---

## Part 7: Liquidity Pools (AMM)

Stellar also supports AMM-style liquidity pools (added 2021). Unlike order books, pools:
- Don't require active management
- Earn 0.3% on every trade automatically
- Use the constant product formula (x × y = k)

### Deposit to a pool

**Prompt Claude Code:**
> *"Write a Node.js script that deposits XLM and a custom testnet token into a Stellar liquidity pool using liquidityPoolDeposit. Show the pool shares received."*

### Withdraw from a pool

**Prompt Claude Code:**
> *"Write a Node.js script that withdraws from a Stellar liquidity pool using liquidityPoolWithdraw with a pool ID and shares amount. Show the assets returned."*

---

## Module Summary

| Operation | What it does |
|-----------|-------------|
| `manageSellOffer` | Place/modify/cancel a sell order |
| `manageBuyOffer` | Place/modify/cancel a buy order |
| `pathPaymentStrictSend` | Send exact amount, receive whatever DEX yields |
| `pathPaymentStrictReceive` | Receive exact amount, pay whatever DEX costs |
| `liquidityPoolDeposit` | Add to AMM pool, earn 0.3% fees |
| Cancel offer | Same operation with `amount: "0"` |

**The DEX killer feature:** Path payments make Stellar the most practical blockchain for real-world remittances and cross-currency transfers today.

---

## What's Next

**Module 5** introduces Soroban — Stellar's smart contract platform. Using Claude Code and Rust, you'll write and deploy your first programmable contract on Stellar's testnet.
