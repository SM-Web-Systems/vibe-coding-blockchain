# Stellar Quiz

## Question 1
Which official library is used to interact with the Stellar network using Node.js or browser-based JavaScript?

- [x] @stellar/stellar-sdk
- [ ] @stellar/horizon-client
- [ ] stellar-core-js
- [ ] vibecode-stellar-lib

**Hint:** Look for the package name that represents the entire Software Development Kit for the platform.

## Question 2
When developing a new application, which Horizon URL should you use to avoid using real funds?

- [ ] https://horizon.stellar.org
- [x] https://horizon-testnet.stellar.org
- [ ] https://friendbot.stellar.org
- [ ] https://testnet.stellar.api

**Hint:** Consider the environment specifically designated as a sandbox for testing.

## Question 3
How is a new account actually 'created' on the Stellar ledger?

- [ ] By registering the public key on the Horizon website.
- [x] By sending at least $1$ XLM to the new public key using the createAccount operation.
- [ ] By generating a keypair using the SDK's random generator.
- [ ] By connecting a secret key to the Testnet Friendbot.

**Hint:** On Stellar, existence on the ledger requires a minimum financial reserve.

## Question 4
What is the primary purpose of the 'sequence number' in a Stellar account?

- [ ] To identify the account's rank in the network.
- [x] To prevent 'replay attacks' by ensuring each transaction is unique and ordered.
- [ ] To calculate the transaction fee based on the number of previous payments.
- [ ] To encrypt the secret key before it is sent to Horizon.

**Hint:** Think about how the network ensures a single payment isn't accidentally processed multiple times.

## Question 5
If a transaction contains one payment operation, what is the standard base fee required in stroops?

- [ ] $1$ stroop
- [x] $100$ stroops
- [ ] $1,000$ stroops
- [ ] $0.01$ stroops

**Hint:** The base fee is equivalent to $0.000001$ XLM.

## Question 6
Which data type must be used when specifying the 'amount' in a Stellar SDK payment operation to avoid precision errors?

- [ ] Number
- [x] String
- [ ] BigInt
- [ ] Buffer

**Hint:** Think about how you would represent a number to keep it exactly as written without mathematical calculation.

## Question 7
What is the character limit for the 'memo' field in a Stellar transaction?

- [x] 28 bytes
- [ ] 64 characters
- [ ] Unlimited
- [ ] 140 bytes

**Hint:** This field is designed to be very compact, often used for identifying customer transfers.

## Question 8
Which error is most likely to occur if you attempt to send a payment from an account that has not been funded by Friendbot yet?

- [ ] Insufficient Funds
- [x] 404 Account Not Found
- [ ] Bad Sequence
- [ ] Transaction Malformed

**Hint:** This is a standard HTTP error code indicating that a resource could not be located.

## Question 9
What critical piece of information distinguishes a Testnet transaction from a Mainnet transaction during the signing process?

- [ ] The Secret Key
- [x] The Network Passphrase
- [ ] The Public Key
- [ ] The Horizon URL

**Hint:** It is a specific string like 'Test SDF Network ; September 2015' used to sign the transaction.

## Question 10
In the Stellar SDK, how can you receive real-time notifications of payments without repeatedly checking the account balance?

- [ ] By using a while(true) loop to poll the API.
- [x] By subscribing to a stream using Server-Sent Events (SSE).
- [ ] By checking the transaction history every 5 seconds.
- [ ] By setting a webhook in the account explorer.

**Hint:** This method involves keeping a connection open to receive pushed data from the server.
