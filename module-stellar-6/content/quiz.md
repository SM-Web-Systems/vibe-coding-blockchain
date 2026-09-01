# Stellar Quiz

## Question 1
What is a defining characteristic of a decentralised application (dApp) as described in the Module 6 architecture overview?

- [ ] User funds and accounts are managed by a centralised server for security.
- [ ] All application images and CSS files must be stored in smart contracts.
- [ ] Smart contracts replace the need for a frontend user interface.
- [x] The application interacts directly with a blockchain instead of a centralised backend server.

**Hint:** Consider the role of the server in a traditional web application versus a dApp.

## Question 2
How does the Freighter wallet extension handle a user's secret key when signing a transaction?

- [x] It signs the transaction within the extension and only returns the signed transaction to the dApp.
- [ ] It shares the secret key with the dApp temporarily to complete the cryptographic signature.
- [ ] It converts the secret key into a public key before sending it to the Horizon server.
- [ ] It requires the dApp to provide a password to unlock the secret key for each transaction.

**Hint:** Think about the security boundary between the browser extension and the website's code.

## Question 3
Why is it necessary to include a Buffer polyfill in the `vite.config.js` for a Stellar dApp?

- [ ] Freighter requires the Buffer API to encrypt the user's public key during connection.
- [ ] It is needed to speed up the rendering of Tailwind CSS components.
- [ ] Vite cannot bundle React applications without a binary data handler.
- [x] The Stellar SDK relies on Node.js global variables that are not natively present in modern web browsers.

**Hint:** Consider the environment where the Stellar SDK was originally intended to operate.

## Question 4
In the `signAndSubmit` utility, what is the purpose of calling `transaction.toXDR()` before sending data to Freighter?

- [ ] To validate that the transaction has enough XLM for the network fee.
- [ ] To compress the transaction size to fit within the 28-byte limit of the memo field.
- [ ] To encrypt the transaction so that the Horizon server cannot read the recipient's address.
- [x] To convert the transaction object into a standard binary format that Freighter can process for signing.

**Hint:** Think about the format required by the Stellar network and wallet APIs to communicate transaction data.

## Question 5
Which technology allows the `TransactionHistory` component to display new transactions in real-time without the user needing to refresh the page?

- [x] Horizon Server-Sent Events (SSE)
- [ ] React Context API
- [ ] Local Storage Polling
- [ ] Vite Hot Module Replacement (HMR)

**Hint:** Identify the protocol used by the Horizon server to push data to the frontend.

## Question 6
When building a `PaymentForm`, what are the specific validation requirements for a Stellar recipient address?

- [ ] It must be exactly 28 characters to match the standard memo byte limit.
- [ ] It must be a valid email address linked to a Federation server.
- [x] It must be a valid public key starting with the letter 'G' and be exactly 56 characters long.
- [ ] It must contain at least one special character to ensure it is not a testnet address.

**Hint:** Consider the standard format and character count of a Stellar G-address.

## Question 7
Which object from the `@stellar/stellar-sdk` is specifically used to interact with Soroban smart contracts on the network?

- [x] SorobanRpc.Server
- [ ] Horizon.Server
- [ ] Freighter.Api
- [ ] TransactionBuilder

**Hint:** Look for the server-related term that refers to Remote Procedure Calls for the smart contract layer.

## Question 8
According to the security checklist, why should a dApp sanitise the memo input before submitting a transaction?

- [x] To prevent the transaction from failing due to the 28-byte limit or invalid control characters.
- [ ] To bypass the need for Freighter signing in small transactions.
- [ ] To ensure the memo is automatically encrypted with the user's secret key.
- [ ] To hide the recipient's public key from the public ledger.

**Hint:** Recall the data constraints for the memo field on the Stellar network.

## Question 9
What is the recommended approach for deploying a Stellar dApp if the goal is to achieve true decentralisation?

- [ ] Hosting the build folder on a centralised VPS like AWS.
- [ ] Running the dApp exclusively on the developer's local machine.
- [x] Deploying the `dist/` folder to IPFS (InterPlanetary File System).
- [ ] Storing the entire React project in a Stellar transaction memo.

**Hint:** Look for the storage method that uses content-addressing and a peer-to-peer network.

## Question 10
In the context of the `useAccountStream` hook, what is a critical step to perform when the component unmounts?

- [ ] Clear the user's public key from localStorage.
- [ ] Submit a final transaction to lock the account sequence number.
- [ ] Delete the transaction history from the Horizon server.
- [x] Close or 'clean up' the SSE stream to prevent memory leaks.

**Hint:** Consider the resources consumed by a persistent connection to a server.
