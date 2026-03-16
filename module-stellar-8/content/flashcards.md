# Remittance Flashcards

## Card 1

**Q:** What is the primary objective of the 'Global Remittance dApp' built in Module 8?

**A:** To allow users to send money across borders by converting currencies in a single Stellar transaction.

---

## Card 2

**Q:** According to the course material, what are the typical fees and transfer times for traditional remittance services?

**A:** Fees of 5–10% and transfer times of 2–5 days.

---

## Card 3

**Q:** What are the two specific performance advantages of using Stellar for remittances over traditional services?

**A:** 5-second transaction times and fees that are a fraction of a cent.

---

## Card 4

**Q:** Which Stellar operation allows for sending one currency and having the recipient receive another in a single transaction?

**A:** Path payment.

---

## Card 5

**Q:** What tool is used for wallet-based authentication in the remittance dApp?

**A:** Freighter.

---

## Card 6

**Q:** Where does the dApp fetch real-time exchange rates from?

**A:** Stellar DEX order books via Horizon.

---

## Card 7

**Q:** What technology is used for real-time transaction history streaming in the dApp?

**A:** Server-Sent Events (SSE).

---

## Card 8

**Q:** In the project setup, why is the 'buffer' dependency included in 'vite.config.js'?

**A:** It is a polyfill required for the Stellar SDK to function in a browser environment.

---

## Card 9

**Q:** Which four directories compose the recommended 'src' structure for the project?

**A:** components, hooks, utils, and context.

---

## Card 10

**Q:** Which environment variable is required to identify the deployed Soroban contract?

**A:** VITE_CONTRACT_ID.

---

## Card 11

**Q:** What is the purpose of the 'StellarContext' in the application architecture?

**A:** To provide global access to the public key, wallet connection functions, and server instances (Horizon and RPC).

---

## Card 12

**Q:** Which specific Horizon method is used in the 'useExchangeRate' hook to find conversion paths?

**A:** strictSendPaths().

---

## Card 13

**Q:** What is the recommended update frequency for the 'useExchangeRate' hook to ensure accurate pricing?

**A:** Every 10 seconds.

---

## Card 14

**Q:** What four values should the 'useExchangeRate' hook return to the component?

**A:** rate, path, loading, and error.

---

## Card 15

**Q:** What is the difference between 'strictSendPayment' and 'strictReceivePayment'?

**A:** strictSendPayment specifies the exact amount sent, while strictReceivePayment specifies the exact amount received.

---

## Card 16

**Q:** When a remittance transaction succeeds, what external resource should be linked to show the details?

**A:** Stellar Expert.

---

## Card 17

**Q:** In the Soroban escrow feature, what is the role of the 'arbiter'?

**A:** A trusted third party who approves the release or refund of the held payment.

---

## Card 18

**Q:** What are the three possible statuses for an escrow payment within the 'EscrowPanel'?

**A:** Pending, Released, and Refunded.

---

## Card 19

**Q:** Why is it important to clean up the SSE stream in the 'TransactionHistory' component?

**A:** To prevent memory leaks and unnecessary network connections when the component unmounts.

---

## Card 20

**Q:** In the transaction history, how should a path payment be displayed to the user?

**A:** As a single row showing the sent asset, an arrow, and the received asset (e.g., 'sent X USDC → received Y BRL').

---

## Card 21

**Q:** What visual indicator is used in the header to identify the 'TESTNET' network?

**A:** A yellow network badge.

---

## Card 22

**Q:** What visual indicator is used in the header to identify the 'MAINNET' network?

**A:** A red network badge.

---

## Card 23

**Q:** Why must all transactions include a 'setTimeout' setting during construction?

**A:** To ensure transaction safety and prevent them from being valid indefinitely if not included in a ledger.

---

## Card 24

**Q:** What parameter in a path payment provides slippage protection by setting a minimum receipt amount?

**A:** destMin.

---

## Card 25

**Q:** Term: Slippage

**A:** The difference between the expected exchange rate and the actual rate executed during a trade.

---

## Card 26

**Q:** How can the remittance dApp be deployed to achieve full decentralization?

**A:** By deploying the build to IPFS via Pinata.

---

## Card 27

**Q:** Term: Anchor

**A:** An institution on the Stellar network that bridges fiat currencies and blockchain assets.

---

## Card 28

**Q:** What is USDC in the context of the Stellar network?

**A:** A USD-pegged stablecoin issued by Circle.

---

## Card 29

**Q:** Concept: strictSendPayment

**A:** A path payment where the sender defines the exact amount of the 'sell' asset they wish to spend.

---

## Card 30

**Q:** Concept: strictReceivePayment

**A:** A path payment where the sender defines the exact amount of the 'buy' asset the recipient must receive.

---

## Card 31

**Q:** Which server instance is specifically used for interacting with Soroban smart contracts?

**A:** SorobanRpc.Server.

---

## Card 32

**Q:** What security practice regarding secret keys must be followed in dApp development?

**A:** Components must never accept, store, or handle secret keys directly.

---

## Card 33

**Q:** In the project structure, what is the purpose of the '.env.example' file?

**A:** To provide a template of required environment variables without exposing actual sensitive configuration.

---

## Card 34

**Q:** What CSS framework is used for the modern design of the remittance dApp components?

**A:** Tailwind CSS.

---

## Card 35

**Q:** What specific animation is suggested for new transactions appearing in the history list?

**A:** A green flash animation.

---

## Card 36

**Q:** What are the four components of 'Vibecoding' as a development approach?

**A:** Describe in plain English, read/understand generated code, verify logic/security, and iterate.

---

## Card 37

**Q:** What must be validated on the 'RemittanceForm' before the transaction can be built?

**A:** The recipient's Stellar address.

---

## Card 38

**Q:** Why is 'VITE_HORIZON_URL' necessary in the environment configuration?

**A:** It tells the application which Horizon server (Testnet or Mainnet) to query for ledger data.

---

## Card 39

**Q:** Which operation type should be used when the sender wants to pay exactly 100 USDC and let the DEX determine the BRL amount?

**A:** strictSendPayment.

---

## Card 40

**Q:** In a Soroban escrow contract, which party typically triggers the 'Release' or 'Refund' functions?

**A:** The arbiter.

---

## Card 41

**Q:** The 'TransactionHistory' component should show the last _____ transactions for the connected account.

**A:** 20

---

## Card 42

**Q:** True or False: The dApp requires a traditional signup process with a username and password.

**A:** False; it uses wallet-based authentication via Freighter.

---

## Card 43

**Q:** What logic should 'useExchangeRate' follow if no conversion path is found between two assets?

**A:** It should handle the case gracefully, likely by returning an error or 'no path' status.

---

## Card 44

**Q:** What is the function of 'destMin' in a 'strictSendPayment' operation?

**A:** It specifies the minimum amount of the destination asset the recipient must receive for the transaction to succeed.

---

## Card 45

**Q:** Which file in a Vite project is modified to include the Buffer polyfill?

**A:** vite.config.js.

---

## Card 46

**Q:** What is a 'Portfolio project' as defined in the glossary?

**A:** A completed, deployable project that demonstrates a developer's skills to potential employers.

---

## Card 47

**Q:** In the Escrow feature, which wallet's escrows are displayed in the 'EscrowPanel'?

**A:** The connected wallet's escrows.

---

## Card 48

**Q:** What determines if the 'EscrowPanel' is visible in the application layout?

**A:** Whether the user has enabled 'escrow mode' on the remittance form.

---

## Card 49

**Q:** What is the purpose of the 'network toggle' in the Stellar Context?

**A:** To allow the application to switch between the Testnet and Mainnet environments.

---

## Card 50

**Q:** What happens if a user tries to send a remittance while the transaction is still processing?

**A:** The submit button should be disabled to prevent duplicate submissions.

---

## Card 51

**Q:** Which dependency provides the API for interacting with the Freighter browser extension?

**A:** @stellar/freighter-api.

---

## Card 52

**Q:** Which dependency is the primary library for building and signing transactions on Stellar?

**A:** @stellar/stellar-sdk.

---

## Card 53

**Q:** What is the benefit of using SSE for transaction history over periodic polling?

**A:** It provides real-time updates with lower latency and less network overhead.

---

## Card 54

**Q:** How should Horizon result codes (like success or failure) be treated in the UI?

**A:** They should be handled gracefully with user-friendly error messages.

---

## Card 55

**Q:** In the application layout, where should the disclaimer regarding 'testnet only' usage be located?

**A:** In the footer.

---

## Card 56

**Q:** What is the default theme suggested for the dApp UI?

**A:** Dark theme.

---

## Card 57

**Q:** In a path payment, what does the 'path' represent?

**A:** The series of intermediary asset conversions used to get from the source asset to the destination asset.

---

## Card 58

**Q:** What is the purpose of the 'VITE_NETWORK' environment variable?

**A:** To define whether the application is running on 'testnet' or 'public' (mainnet).

---

## Card 59

**Q:** How does the dApp UI differentiate between 'sent' and 'received' transactions in the history?

**A:** By using direction icons.

---

## Card 60

**Q:** Which component is responsible for building the 'strictSendPayment' transaction?

**A:** RemittanceForm.

---

## Card 61

**Q:** What is the core value proposition shown to users who have not yet connected their wallet?

**A:** Send money globally in 5 seconds for less than a cent.

---

## Card 62

**Q:** If a transaction is built on the frontend, how is it signed in this dApp architecture?

**A:** Via the Freighter browser extension.

---

## Card 63

**Q:** Why is the use of 'strictSendPaths' critical for the 'useExchangeRate' hook?

**A:** It allows the app to discover the most efficient market rate available on the DEX before sending.

---

## Card 64

**Q:** What information should be passed into the 'useExchangeRate' hook?

**A:** The selling asset (e.g., USDC) and the buying asset (e.g., BRL).

---

## Card 65

**Q:** In the glossary, how is 'Remittance' defined?

**A:** An international money transfer, traditionally expensive and slow.

---
