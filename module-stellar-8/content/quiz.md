# Remittance Quiz

## Question 1
What is the primary technical advantage of using Stellar's path payments for a global remittance application?

- [x] They allow for the atomic conversion and sending of funds in a single transaction.
- [ ] They bypass the need for any network fees when sending stablecoins.
- [ ] They eliminate the requirement for the recipient to have a trustline for the asset.
- [ ] They provide a way to send payments to Ethereum addresses directly.

**Hint:** Think about how multiple steps like 'trade' and 'send' are combined into one event.

## Question 2
When building a remittance form, why is it critical to include a destMin value in a path payment transaction?

- [x] To ensure the transaction fails if the exchange rate slips beyond a certain threshold.
- [ ] To specify the maximum amount of XLM the sender is willing to pay in fees.
- [ ] To verify that the destination account has enough 'minimum balance' to exist.
- [ ] To calculate the speed of the transaction across different ledgers.

**Hint:** Market prices on a decentralized exchange can change between the time a transaction is built and when it is confirmed.

## Question 3
In the context of the course's security practices, how should the dApp handle the user's secret keys?

- [x] The dApp should never accept or store secret keys, relying instead on a wallet like Freighter.
- [ ] The secret keys should be stored in the browser's localStorage for convenience.
- [ ] The dApp should encrypt the secret keys in a .env file before deployment.
- [ ] The secret keys should be sent to the Horizon server via an encrypted POST request.

**Hint:** Recall the security principle regarding the 'separation of concerns' between the application and the signer.

## Question 4
What is the specific purpose of the strictSendPayment operation in a remittance dApp?

- [x] To send a precise amount of the source asset while the destination amount varies based on the rate.
- [ ] To ensure the recipient receives an exact amount of the destination asset.
- [ ] To force the transaction to use only the XLM native asset for the path.
- [ ] To prevent any conversion from happening during the payment process.

**Hint:** Consider the name of the operation and which part of the transaction—the 'send' or the 'receive'—is fixed.

## Question 5
Which Stellar component is used to provide real-time updates for the transaction history in the capstone project?

- [x] Horizon SSE (Server-Sent Events) streaming.
- [ ] Soroban RPC polling.
- [ ] The useExchangeRate custom hook.
- [ ] Standard REST API GET requests on a 1-second interval.

**Hint:** Think about the technology used for 'push' notifications from the server to the client.

## Question 6
In the Soroban escrow feature of the remittance app, what is the role of the 'arbiter'?

- [x] A trusted third party who approves the release or refund of the held payment.
- [ ] The automated liquidity provider on the Stellar DEX.
- [ ] The developer who deployed the smart contract to the network.
- [ ] The validator node responsible for confirming the transaction block.

**Hint:** This person acts as a 'judge' or 'referee' for the transaction.

## Question 7
Which Horizon server method is most appropriate for the useExchangeRate hook to find the best conversion rate?

- [x] Server.strictSendPaths()
- [ ] Server.accounts()
- [ ] Server.orderbook()
- [ ] Server.transactions()

**Hint:** Look for a method name that specifically refers to finding a 'path' for a 'strict send'.

## Question 8
What is the purpose of the polyfill for Buffer in the vite.config.js file?

- [x] To support the Stellar SDK, which relies on Node.js-specific global objects not natively in browsers.
- [ ] To increase the speed of transaction signing in the browser.
- [ ] To allow the app to store large amounts of transaction data in memory.
- [ ] To secure the connection between the dApp and the Soroban RPC server.

**Hint:** Think about why a tool built for the backend (Node.js) might need help running in a frontend (browser) environment.

## Question 9
If a user wants to send USD but the recipient wants to receive BRL (Brazilian Real), what must exist on the Stellar network for this to work?

- [x] A path of liquidity (order books) connecting USD to BRL, potentially through other assets.
- [ ] A direct legal agreement between the central banks of the US and Brazil.
- [ ] The sender must have a BRL account balance before they start the transaction.
- [ ] A Soroban smart contract must be manually written for every currency pair.

**Hint:** Consider how markets function and how assets are swapped in a decentralized environment.

## Question 10
In the final project security audit, what is suggested regarding the setTimeout property of transactions?

- [x] Every transaction should have a timeout to prevent it from hanging in the mempool indefinitely if fees spike.
- [ ] Timeouts should be avoided to ensure the transaction eventually goes through regardless of time.
- [ ] Timeouts are only required for transactions involving smart contracts (Soroban).
- [ ] The timeout should be set to exactly 5 seconds to match the ledger close time.

**Hint:** This is related to 'Transaction Safety' mentioned in the Module 7 security review.
