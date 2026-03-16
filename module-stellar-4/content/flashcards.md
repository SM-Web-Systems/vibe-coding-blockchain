# Trading Flashcards

## Card 1

**Q:** How does the Stellar DEX architecture differ from Ethereum-based exchanges like Uniswap?

**A:** It is built directly into the protocol as native operations rather than requiring smart contract deployment.

---

## Card 2

**Q:** What is the typical settlement time for trades executed on the Stellar DEX?

**A:** All trades settle within the same 3 to 5 second consensus round.

---

## Card 3

**Q:** Which trading mechanism does the Stellar DEX use instead of an Automated Market Maker (AMM) by default?

**A:** An order book-based system.

---

## Card 4

**Q:** What is the primary function of a Stellar Path Payment?

**A:** It allows a sender to send one asset while the receiver receives a completely different asset through automatic routing.

---

## Card 5

**Q:** Which Stellar operation is used to create, modify, or cancel a sell offer?

**A:** The `manageSellOffer` operation.

---

## Card 6

**Q:** When using `manageSellOffer`, what value should the `offerId` parameter be set to for a new offer?

**A:** 0

---

## Card 7

**Q:** How is an existing DEX offer cancelled using the `manageSellOffer` operation?

**A:** By submitting the operation with the existing `offerId` and setting the amount to "0".

---

## Card 8

**Q:** How is the price defined in a Stellar DEX offer operation?

**A:** It is expressed as a ratio consisting of a numerator (n) and a denominator (d).

---

## Card 9

**Q:** What happens to a Stellar DEX offer if there is no immediate matching offer on the other side of the book?

**A:** The offer sits in the order book until it is either matched or cancelled.

---

## Card 10

**Q:** Which operation is used to place an offer to buy a specific, exact amount of an asset?

**A:** The `manageBuyOffer` operation.

---

## Card 11

**Q:** Which path payment type is used when the sender wants to fix the amount of the asset they are sending?

**A:** The `pathPaymentStrictSend` operation.

---

## Card 12

**Q:** Which path payment type guarantees the receiver gets an exact amount of their preferred asset?

**A:** The `pathPaymentStrictReceive` operation.

---

## Card 13

**Q:** Which Horizon API endpoint is used to find the best conversion paths for a payment?

**A:** The `/paths` endpoint.

---

## Card 14

**Q:** Term: Slippage

**A:** Definition: The difference between the expected price of a trade and the actual price at which the trade is executed.

---

## Card 15

**Q:** What is the role of an "Anchor" in a real-world Stellar remittance application?

**A:** It acts as a bridge that issues Stellar tokens in exchange for fiat deposits and pays out fiat for token redemptions.

---

## Card 16

**Q:** Term: Spread

**A:** Definition: The difference between the best bid (buy price) and the best ask (sell price) in an order book.

---

## Card 17

**Q:** In a market-making bot, how is the "mid-price" typically calculated?

**A:** By taking the average of the highest bid price and the lowest ask price.

---

## Card 18

**Q:** Why does a trading bot cancel existing open offers before placing new ones?

**A:** To avoid "stacking" stale orders that no longer reflect the current market price.

---

## Card 19

**Q:** What trading fee is earned by liquidity providers in Stellar's native AMM pools?

**A:** A 0.3% fee on every trade.

---

## Card 20

**Q:** Which operation is used to add assets to a Stellar Liquidity Pool?

**A:** The `liquidityPoolDeposit` operation.

---

## Card 21

**Q:** What does a user receive upon depositing assets into a Stellar Liquidity Pool?

**A:** Pool shares representing their portion of the pool.

---

## Card 22

**Q:** Which operation allows a user to redeem their pool shares for the underlying assets?

**A:** The `liquidityPoolWithdraw` operation.

---

## Card 23

**Q:** In Node.js, which network identifier is required to sign transactions for the Stellar test network?

**A:** `Networks.TESTNET`

---

## Card 24

**Q:** Concept: Bid

**A:** Definition: An offer placed in the order book to buy an asset at a specific price.

---

## Card 25

**Q:** Concept: Ask

**A:** Definition: An offer placed in the order book to sell an asset at a specific price.

---

## Card 26

**Q:** The ability of the Stellar DEX to route through intermediate assets (e.g., GBP → XLM → ZAR) is known as _____.

**A:** Multi-hop routing (or Path Payments)

---

## Card 27

**Q:** What is a "passive" fill in the context of a Stellar DEX offer?

**A:** An immediate match and settlement that occurs the moment an offer is submitted.

---

## Card 28

**Q:** Unlike Ethereum, why are there no gas fees specifically for providing liquidity on the Stellar DEX?

**A:** DEX and liquidity provision are native protocol features, not gas-intensive smart contracts.

---

## Card 29

**Q:** How does `pathPaymentStrictSend` handle the receive amount?

**A:** The sender defines the exact send amount, and the receiver gets the best possible amount the path yields.

---

## Card 30

**Q:** How does `pathPaymentStrictReceive` handle the send amount?

**A:** The receiver is guaranteed an exact amount, while the sender pays a variable amount based on market liquidity.

---

## Card 31

**Q:** What is the primary benefit of using Stellar Liquidity Pools over Order Books for small-cap assets?

**A:** They provide automatic, constant liquidity without the need for active order management.

---

## Card 32

**Q:** Term: Market Maker

**A:** Definition: An entity that provides liquidity by simultaneously placing buy and sell offers for an asset pair.

---
