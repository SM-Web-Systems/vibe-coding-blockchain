# Stellar Flashcards

## Card 1

**Q:** Which official library is used to interact with the Stellar network from Node.js or browser-based JavaScript?

**A:** The @stellar/stellar-sdk library.

---

## Card 2

**Q:** What is the specific URL for the Stellar Horizon API on the testnet environment?

**A:** https://horizon-testnet.stellar.org

---

## Card 3

**Q:** What is the specific URL for the Stellar Horizon API on the mainnet environment?

**A:** https://horizon.stellar.org

---

## Card 4

**Q:** In the Stellar ecosystem, what role does the Horizon server fulfill?

**A:** It acts as the HTTP API layer for querying account data and submitting transactions.

---

## Card 5

**Q:** Which specific Stellar operation is required to bring a new account into existence on the ledger?

**A:** The createAccount operation.

---

## Card 6

**Q:** What is the minimum amount of XLM required to fund a new account for it to exist on the Stellar ledger?

**A:** 1 XLM

---

## Card 7

**Q:** What testnet-only service is used to provide free XLM for account creation and testing?

**A:** Friendbot

---

## Card 8

**Q:** What is the first mandatory step in the process of building a payment transaction using the SDK?

**A:** Load the sender's account from the Horizon server.

---

## Card 9

**Q:** Why must the sender's account be loaded from Horizon before a transaction is built?

**A:** To retrieve the current sequence number for the account.

---

## Card 10

**Q:** What is the purpose of the per-account sequence number in Stellar transactions?

**A:** To prevent replay attacks by ensuring each transaction is unique and processed in order.

---

## Card 11

**Q:** What is the smallest unit of XLM called?

**A:** A stroop

---

## Card 12

**Q:** How many stroops are equal to 1 XLM?

**A:** 10,000,000 stroops

---

## Card 13

**Q:** What is the standard base fee for a single operation on the Stellar network?

**A:** 100 stroops (or 0.000001 XLM).

---

## Card 14

**Q:** What is the maximum size allowed for the optional memo field in a Stellar transaction?

**A:** 28 bytes

---

## Card 15

**Q:** In terms of data types, how must XLM amounts be represented when using the SDK to prevent floating-point errors?

**A:** As strings.

---

## Card 16

**Q:** Which network passphrase variable is used when signing transactions intended for the Stellar testnet?

**A:** Networks.TESTNET

---

## Card 17

**Q:** Which network passphrase variable is used when signing transactions intended for the Stellar mainnet?

**A:** Networks.PUBLIC

---

## Card 18

**Q:** In the context of Stellar error handling, what does a 404 error typically signify?

**A:** The account has not been funded yet or the public key does not exist on the network.

---

## Card 19

**Q:** What specific condition triggers a 'No Trustline' error during a transaction?

**A:** Attempting to send a non-XLM asset to an account that has not authorized (trusted) that asset.

---

## Card 20

**Q:** What is the primary cause of a 'Bad Sequence' error during transaction submission?

**A:** Submitting multiple transactions simultaneously or using an outdated account object.

---

## Card 21

**Q:** Which SDK method is used to define the native XLM asset in code?

**A:** Asset.native()

---

## Card 22

**Q:** What is a Transaction Hash?

**A:** A unique 64-character identifier for every transaction on the Stellar ledger.

---

## Card 23

**Q:** Which Horizon protocol allows for receiving real-time payment notifications without polling?

**A:** Server-Sent Events (SSE) or streaming.

---

## Card 24

**Q:** In a Stellar account, what are 'Trustlines' used for?

**A:** To track which specific assets (other than XLM) an account is authorized to hold.

---

## Card 25

**Q:** In the account structure, what is the purpose of 'Signers'?

**A:** To list the public keys authorized to sign transactions for that account, facilitating multi-signature security.

---

## Card 26

**Q:** What are 'Data entries' within a Stellar account?

**A:** Arbitrary key-value pairs stored on-chain directly on the account ledger entry.

---

## Card 27

**Q:** When building a transaction with the SDK, which class is typically used to manage the construction process?

**A:** TransactionBuilder

---

## Card 28

**Q:** What information does a Stellar transaction history display for a specific operation within a transaction?

**A:** The direction (sent/received), amount, asset type, and counterparty address.

---

## Card 29

**Q:** Which Stellar Explorer URL pattern is used to view a transaction on the testnet?

**A:** https://stellar.expert/explorer/testnet/tx/TRANSACTION_HASH

---

## Card 30

**Q:** What must be verified in generated code to ensure a transaction isn't accidentally submitted to the wrong network?

**A:** The network passphrase (TESTNET vs. PUBLIC).

---

## Card 31

**Q:** What is the likely fix for an 'Insufficient Funds' error in a payment script?

**A:** Check that the balance covers the payment amount, the transaction fee, and the minimum reserve.

---

## Card 32

**Q:** What logic should be implemented to ensure the recipient can receive a payment in a CLI tool?

**A:** Check that the recipient account exists on the ledger before building the transaction.

---

## Card 33

**Q:** How does the SDK handle the sequence number if the account object is loaded immediately before building?

**A:** It automatically increments the sequence number during the build process.

---

## Card 34

**Q:** Which field in the Horizon error response contains the specific Stellar-specific failure codes?

**A:** error.response.data.extras.result_codes

---

## Card 35

**Q:** Term: Stroop

**A:** Definition: The smallest unit of currency on the Stellar network, where 1 XLM equals 10^7 units.

---

## Card 36

**Q:** Process: Creating an account on Testnet

**A:** Step: Generate a keypair, then fund the public key using Friendbot.

---

## Card 37

**Q:** What is the consequence of sending a malformed transaction regarding the network passphrase?

**A:** The transaction will fail because the signature will be invalid for the target network.

---

## Card 38

**Q:** In the context of the SDK, what does 'streaming' payments mean?

**A:** Subscribing to a real-time event stream from Horizon that pushes new payment data as it occurs.

---

## Card 39

**Q:** What data is typically displayed in a formatted 'balances' table for a Stellar account?

**A:** The amount and asset code for every asset held by the account, including XLM.

---

## Card 40

**Q:** What is the primary risk of printing a secret key in logs during production development?

**A:** Compromising the security of the account and its funds.

---
