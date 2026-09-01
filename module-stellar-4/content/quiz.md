# Exchange Quiz

## Question 1
How does the Stellar DEX fundamentally differ from Decentralized Exchanges like Uniswap on Ethereum?

- [ ] Stellar uses smart contracts to manage liquidity pools and order matching.
- [ ] Stellar requires specialized 'gas' tokens to provide liquidity to the DEX.
- [ ] Stellar's DEX only supports the native XLM token and excludes custom assets.
- [x] Stellar's DEX is built directly into the protocol as native operations.

**Hint:** Think about where the logic for the exchange resides within the blockchain's architecture.

## Question 2
What is the typical settlement time for a trade executed on the Stellar DEX?

- [x] 3-5 seconds
- [ ] Exactly 1 minute
- [ ] 10-15 minutes
- [ ] Instantaneous (under 100 milliseconds)

**Hint:** Recall the standard duration of a Stellar consensus round.

## Question 3
In the `manageSellOffer` operation, how is the price of the asset represented?

- [ ] A single floating-point number
- [ ] A total value in XLM divided by the amount
- [x] An object with a numerator and a denominator
- [ ] A string containing the hex value of the price

**Hint:** Consider how a computer represents fractions accurately without using decimals.

## Question 4
To cancel an existing offer on the DEX, what specific change must be made to the `manageSellOffer` operation?

- [ ] Set the `offerId` to 
- [ ] Use the `deleteOffer` operation instead
- [x] Set the `amount` to "0" and provide the existing `offerId`
- [ ] Change the `buying` and `selling` assets to be identical

**Hint:** Think about what quantity would signify that you no longer wish to sell anything.

## Question 5
What is the primary difference between `pathPaymentStrictSend` and `pathPaymentStrictReceive`?

- [ ] `StrictSend` only works with order books, while `StrictReceive` only works with liquidity pools.
- [ ] `StrictSend` guarantees the receiver's amount, while `StrictReceive` guarantees the sender's amount.
- [ ] `StrictSend` is used for XLM, while `StrictReceive` is used for custom assets.
- [x] `StrictSend` fixes the amount sent, while `StrictReceive` fixes the amount received.

**Hint:** Look at the names to determine which part of the payment (the source or the destination) is being held constant.

## Question 6
When building a market-making bot, what is the 'spread'?

- [x] The difference between the best bid and the best ask
- [ ] The maximum amount of slippage allowed in a path payment
- [ ] The fee charged by the Stellar network for placing an offer
- [ ] The total volume of trades over a 24-hour period

**Hint:** Consider the space between the buyers' highest price and the sellers' lowest price.

## Question 7
Which Horizon endpoint should a developer query to find the most efficient conversion route for a path payment?

- [ ] `/order_book` 
- [ ] `/offers` 
- [x] `/paths` 
- [ ] `/transactions` 

**Hint:** The name of the endpoint matches the name of the feature used for cross-currency remittances.

## Question 8
What is the standard trading fee earned by liquidity providers in a Stellar native AMM pool?

- [ ] 0.01\%
- [ ] 1.0\%
- [ ] 0.05\%
- [x] 0.3\%

**Hint:** Think of the percentage that is standard for many decentralized finance liquidity pools, also mentioned in Module 4.

## Question 9
In a cross-border remittance scenario using Stellar, what role does an 'Anchor' play?

- [ ] They provide the code for the trading bots that execute the path payments.
- [ ] They are the specialized nodes that only handle DEX order books.
- [x] They act as a bridge between fiat currency and Stellar tokens.
- [ ] They serve as a decentralized identity provider for the sender and receiver.

**Hint:** Think of them as the 'on-ramps' and 'off-ramps' of the network.

## Question 10
What happens if a `manageSellOffer` is submitted but there is no matching offer on the other side of the order book?

- [ ] The transaction fails and the fee is refunded.
- [ ] The offer is automatically converted into a liquidity pool deposit.
- [ ] The network cancels the offer after the next 5 second ledger close.
- [x] The offer sits in the order book until it is matched or cancelled.

**Hint:** Consider how a limit order functions on a standard stock exchange.
