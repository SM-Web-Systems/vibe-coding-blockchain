# Vibecode Blockchain: Module 4 — The Stellar DEX & Cross-Border Payments

## Course Context
Module 4 of the "Vibecode Blockchain" course. Students have issued custom assets (Module 3), sent payments (Module 2), and set up their environment (Module 1). Now they'll master Stellar's built-in DEX — placing offers, executing path payments, and building a simple trading bot. This module unlocks the real power of Stellar for cross-currency remittances and DeFi-like functionality without smart contracts.

---

## Part 1: The Stellar DEX — No Contract Needed

### What Makes the Stellar DEX Different
Most decentralized exchanges (like Uniswap on Ethereum) require smart contracts and complex liquidity pool mechanics. Stellar's DEX is **built directly into the protocol** as native operations — no contract deployment, no gas fees for liquidity provision, no smart contract risk.

Key features:
- **Order book based** (not AMM like Uniswap) — you place limit orders
- **Instant settlement** — trades settle in the same 3-5 second consensus round
- **Path Payments** — Stellar automatically routes through multiple order books to find the best conversion path
- **Any asset pair** — you can trade any two Stellar assets, even brand-new ones

### Order Book Mechanics
The Stellar DEX maintains an order book for every asset pair. When you submit an offer:
- If there's a matching offer on the other side → immediate fill (passive)
- If no match → your offer sits in the order book until matched or cancelled

---

## Part 2: Placing Offers — manageSellOffer and manageBuyOffer

### manageSellOffer
Place an offer to sell one asset and receive another.

**Parameters:**
- `selling` — the Asset you want to sell (e.g., MYTOKEN)
- `buying` — the Asset you want to receive (e.g., XLM, Asset.native())
- `amount` — how much of the selling asset to offer
- `price` — the price as a ratio {n: numerator, d: denominator}
- `offerId` — 0 to create new, existing ID to modify or cancel

**Vibecoding prompt:**
> "Write a Node.js function called createSellOffer that places a sell offer on the Stellar testnet DEX. Parameters: seller secret key, selling asset code, selling issuer, buying asset (XLM by default), amount to sell, and price per unit in XLM. Build the manageSellOffer operation, sign with Networks.TESTNET, submit to Horizon testnet. Return the offer ID from the result so it can be cancelled later."

### manageBuyOffer
Place an offer to buy a specific amount of an asset.

**Vibecoding prompt:**
> "Write a Node.js function called createBuyOffer that places a buy offer on the Stellar testnet DEX. Parameters: buyer secret key, buying asset code and issuer, amount to buy, selling asset (XLM by default), and max price willing to pay. Use manageBuyOffer operation."

### Viewing Offers
After placing an offer, view it programmatically:

**Vibecoding prompt:**
> "Write a Node.js function that fetches and displays all open offers for a specific Stellar account on testnet. For each offer show: offer ID, selling asset, buying asset, amount, price, and a Stellar Expert link."

### Cancelling an Offer
To cancel, submit manageSellOffer with the same offerId and amount = "0".

**Vibecoding prompt:**
> "Write a Node.js function called cancelOffer that cancels an open DEX offer. Take account secret key and offer ID as parameters. Submit manageSellOffer with amount '0' and the existing offer ID."

---

## Part 3: Path Payments — Cross-Currency Superpower

### What is a Path Payment?
A path payment lets you send one asset to someone who receives a completely different asset. Stellar automatically routes through intermediate order books to perform the conversion.

**Example: Sending money from South Africa to Nigeria**
```
Sender pays ZAR → [ZAR/XLM DEX] → XLM → [XLM/NGN DEX] → Receiver gets NGN
```
The sender never holds NGN. The receiver never holds ZAR. Stellar handles everything automatically. Settlement time: 5 seconds.

### pathPaymentStrictSend
Send a specific amount of the source asset, receive whatever the path yields.
- You know exactly how much you're sending
- The receiver gets the best available amount

**Vibecoding prompt:**
> "Write a Node.js function called pathPaymentSend that:
> 1. Takes sender secret key, receiver public key, send asset (code+issuer), send amount, receive asset (code+issuer), minimum receive amount, and optional path as parameters
> 2. Fetches the best payment path from Horizon's /paths endpoint if no path is provided
> 3. Builds a pathPaymentStrictSend operation
> 4. Signs with Networks.TESTNET and submits
> 5. Returns the amounts sent and received from the transaction result"

### pathPaymentStrictReceive
Guarantee the receiver gets an exact amount, you pay whatever the path costs.
- The receiver knows exactly what they'll receive
- You might pay slightly more depending on DEX liquidity

**Vibecoding prompt:**
> "Write a Node.js function called pathPaymentReceive that guarantees the receiver gets an exact amount of their preferred asset. Use pathPaymentStrictReceive operation. Find the path automatically from Horizon."

### Finding the Best Path
Before executing a path payment, query Horizon for available paths:

**Vibecoding prompt:**
> "Write a Node.js function called findPaymentPaths that queries the Stellar Horizon /paths/strict-send endpoint to find the best conversion paths for a given source asset, amount, and destination asset. Display each path with: intermediate assets, estimated receive amount, and implied exchange rate."

---

## Part 4: Reading the DEX — Order Books and Trades

### Fetching Order Books
**Vibecoding prompt:**
> "Write a Node.js function called getOrderBook that fetches and displays the current order book for an asset pair on the Stellar testnet DEX. Show: top 5 bids, top 5 asks, spread, and mid price. Take buying asset and selling asset as parameters."

### Trade History
**Vibecoding prompt:**
> "Write a Node.js function that fetches the last 20 trades for a specific asset pair on the Stellar testnet DEX. For each trade display: timestamp, price, base amount, counter amount, and whether it was a buy or sell."

---

## Part 5: Building a Simple Trading Bot

### The Bot Strategy: Simple Market Maker
A market maker places both buy and sell offers around the mid-price, earning the spread when both sides fill.

**Architecture:**
1. Fetch current mid-price from DEX
2. Place a buy offer 1% below mid-price
3. Place a sell offer 1% above mid-price
4. Monitor for fills
5. Replace filled offers

**Vibecoding the bot:**
> "Create a Node.js market making bot for the Stellar testnet DEX called stellar-bot.js. It should:
> 1. Take a trading pair (e.g., MYTOKEN/XLM), account secret key, and order size as config
> 2. Fetch the current mid-price from the Stellar DEX order book
> 3. Cancel any existing open offers for this pair
> 4. Place a buy offer 1% below mid-price and a sell offer 1% above mid-price
> 5. Wait 30 seconds and repeat the cycle
> 6. Log all actions with timestamps
> Use a loop with setInterval for the refresh cycle."

**What to verify:**
- Bot never uses mainnet — check Horizon URL
- Bot handles errors gracefully (doesn't crash on single API failure)
- Offers are cancelled before placing new ones (avoids stacking stale orders)
- Secret key is loaded from config file, never hardcoded

---

## Part 6: Real-World Remittance Application

### Building a Cross-Border Payment Service
**Scenario:** Migrant workers sending money from the UK to South Africa using Stellar path payments.

**The flow:**
1. Worker deposits GBP with a UK anchor (gets GBP tokens on Stellar)
2. App executes path payment: GBP → XLM → ZAR (via DEX)
3. Recipient in South Africa receives ZAR tokens
4. ZAR anchor pays out real rands to recipient's bank

**Vibecoding the remittance app:**
> "Create a Node.js remittance simulation for the Stellar testnet. Include:
> 1. A function that simulates a GBP deposit (mints test GBP tokens to sender)
> 2. A function that finds the best GBP→ZAR path via Stellar DEX
> 3. A function that executes the path payment with a 2% slippage tolerance
> 4. A function that displays the exchange rate, fees, and estimated arrival time
> 5. A receipt showing: amount sent, amount received, exchange rate, total fees
> Use real testnet assets where possible (you can create your own test GBP and ZAR tokens)."

---

## Part 7: Stellar Liquidity Pools (AMM)

### What are Liquidity Pools on Stellar?
In 2021, Stellar added AMM (Automated Market Maker) liquidity pools — similar to Uniswap but native to the protocol.

Unlike order books:
- You deposit a pair of assets (e.g., XLM + MYTOKEN)
- Anyone can trade against your pool
- You earn a 0.3% fee on every trade
- No orders to manage — it's automatic

### Depositing to a Liquidity Pool
**Vibecoding prompt:**
> "Write a Node.js script that deposits XLM and a custom testnet token into a Stellar liquidity pool. Use the liquidityPoolDeposit operation. Take account secret key, asset A (XLM), asset B (MYTOKEN + issuer), and amounts as parameters. Show the pool shares received."

### Withdrawing from a Liquidity Pool
**Vibecoding prompt:**
> "Write a Node.js script that withdraws from a Stellar liquidity pool and receives the underlying assets. Use liquidityPoolWithdraw with the pool ID and shares to redeem."

---

## Module Summary

| Concept | Key Fact |
|---------|----------|
| DEX type | Order book based (not AMM) — place limit orders |
| manageSellOffer | Create/modify/cancel sell offers |
| manageBuyOffer | Create/modify/cancel buy offers |
| Path Payment | Cross-currency conversion in a single transaction |
| pathPaymentStrictSend | Exact send amount, variable receive |
| pathPaymentStrictReceive | Variable send amount, exact receive |
| Cancel offer | manageSellOffer with offerId and amount="0" |
| Liquidity Pools | AMM pools earning 0.3% trade fees |
| Settlement | All DEX trades settle in 3-5 seconds |

---

## Glossary for Module 4

| Term | Definition |
|------|-----------|
| DEX | Decentralized Exchange built into the Stellar protocol |
| Order Book | List of open buy and sell offers for an asset pair |
| Bid | Offer to buy an asset at a specific price |
| Ask | Offer to sell an asset at a specific price |
| Spread | Difference between best bid and best ask |
| manageSellOffer | Stellar operation to create/modify/cancel a sell offer |
| manageBuyOffer | Stellar operation to create/modify/cancel a buy offer |
| Path Payment | Multi-hop payment converting through intermediate assets |
| pathPaymentStrictSend | Path payment where send amount is fixed |
| pathPaymentStrictReceive | Path payment where receive amount is fixed |
| Slippage | Difference between expected and actual execution price |
| Market Maker | Entity providing liquidity by placing both buy and sell offers |
| Liquidity Pool | AMM pool where users deposit assets to earn trading fees |
| liquidityPoolDeposit | Operation to add assets to a liquidity pool |
| AMM | Automated Market Maker — algorithmic trading mechanism |
| Anchor | Institution bridging fiat currency to Stellar tokens |
