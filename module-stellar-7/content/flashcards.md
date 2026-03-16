# Security Flashcards

## Card 1

**Q:** Why is security considered a first-class concern in blockchain development compared to traditional web development?

**A:** Transactions are irreversible and confirmed funds cannot be undone.

---

## Card 2

**Q:** What happens to funds in Stellar if they are sent to an incorrect address or destroyed by a bug?

**A:** The funds are permanently lost.

---

## Card 3

**Q:** How does the update process for smart contracts differ from traditional software patches?

**A:** Smart contracts cannot be patched once deployed and must be replaced with entirely new versions.

---

## Card 4

**Q:** What is the security implication of public keys being visible on a public ledger?

**A:** Anyone can monitor an address and see its entire transaction history.

---

## Card 5

**Q:** In the vibecoding security workflow, what is the purpose of the 'Review' step using Claude Code?

**A:** To audit the code for vulnerabilities such as missing authentication checks or integer overflows.

---

## Card 6

**Q:** In the vibecoding security workflow, what should you ask Claude Code to do after fixing identified issues?

**A:** Write adversarial test cases to further challenge the code.

---

## Card 7

**Q:** What is the cardinal rule regarding user secret keys in Stellar development?

**A:** Never store, transmit, or handle a user's secret key.

---

## Card 8

**Q:** What is the risk if a developer violates the cardinal rule of key management?

**A:** Attackers who compromise the server or database can drain every user's wallet.

---

## Card 9

**Q:** Which tool should be used to ensure a user's secret key never leaves the browser's secure storage during a transaction?

**A:** Freighter (or another wallet extension).

---

## Card 10

**Q:** Where should backend services store Stellar credentials to avoid exposing them in source code?

**A:** Environment variables.

---

## Card 11

**Q:** Which key in the 'Separation of Concerns' pattern is responsible for generating new tokens?

**A:** The Issuer key.

---

## Card 12

**Q:** Where should the Issuer key be stored for maximum security?

**A:** Offline in hardware wallets or cold storage.

---

## Card 13

**Q:** What is the primary function of the Distributor key in token operations?

**A:** To manage the distribution of tokens.

---

## Card 14

**Q:** What type of wallet is intended for day-to-day operations with a minimal balance?

**A:** A hot wallet.

---

## Card 15

**Q:** When must user input that becomes a blockchain transaction be validated?

**A:** Every piece of input must be validated before the transaction is built.

---

## Card 16

**Q:** Which function from the Stellar SDK should be used to validate the format of a public key?

**A:** StrKey.decodeEd25519PublicKey

---

## Card 17

**Q:** What are the two specific requirements for validating a Stellar transaction amount?

**A:** It must be a positive number with a maximum of 7 decimals.

---

## Card 18

**Q:** What is the maximum byte limit for a Stellar transaction memo?

**A:** The limit is 28 bytes.

---

## Card 19

**Q:** What are the format requirements for a custom Stellar asset code?

**A:** It must be between 1 and 12 alphanumeric characters.

---

## Card 20

**Q:** Which Soroban function must be present in every state-changing function to verify the caller?

**A:** require_auth()

---

## Card 21

**Q:** To prevent integer overflow in Soroban contracts, what type of arithmetic should be used?

**A:** Checked arithmetic operations like checked_add or checked_sub.

---

## Card 22

**Q:** In Soroban storage, which type is appropriate for holding contract configuration data?

**A:** Instance storage.

---

## Card 23

**Q:** In Soroban storage, which type is appropriate for holding persistent user data?

**A:** Persistent storage.

---

## Card 24

**Q:** What is the purpose of implementing 'initialization guards' in a Soroban contract?

**A:** To prevent the contract from being initialized more than once.

---

## Card 25

**Q:** What is the 'Immutable Admin Pattern' in smart contract security?

**A:** A design where the admin address cannot be changed once it has been set.

---

## Card 26

**Q:** What is the security risk of submitting a transaction without a timeout (timebound)?

**A:** The transaction can be replayed or submitted later if it fails to go through immediately.

---

## Card 27

**Q:** Why is it necessary to simulate Soroban transactions before they are submitted to the network?

**A:** To calculate the exact fees required and validate the call before execution.

---

## Card 28

**Q:** In Stellar transaction error handling, what does the result code 'tx_insufficient_balance' mean?

**A:** The account lacks enough XLM to cover the transaction amount and required fees.

---

## Card 29

**Q:** What does the Stellar result code 'tx_bad_seq' indicate about a transaction?

**A:** The transaction sequence number is incorrect.

---

## Card 30

**Q:** What does the Stellar result code 'op_no_destination' indicate?

**A:** The destination account for the operation does not exist.

---

## Card 31

**Q:** What does the Stellar result code 'op_no_trust' indicate?

**A:** The account does not have a trustline for the specific asset being sent.

---

## Card 32

**Q:** What does the Stellar result code 'op_line_full' indicate during a transaction?

**A:** The payment would cause the destination's trustline limit to be exceeded.

---

## Card 33

**Q:** What is the mandatory workflow rule regarding deployment to the Stellar mainnet?

**A:** Never deploy to mainnet until you have tested extensively on testnet.

---

## Card 34

**Q:** How does the cost of errors differ between Stellar's Testnet and Mainnet?

**A:** Errors on testnet have no financial cost, whereas errors on mainnet can be catastrophic.

---

## Card 35

**Q:** What is the purpose of the 'Friendbot' in the Stellar ecosystem?

**A:** A testnet faucet that provides free XLM to fund new accounts.

---

## Card 36

**Q:** What safety check should a network configuration module perform when switching to mainnet?

**A:** It should throw an error if the network is set to 'mainnet' without explicit confirmation.

---

## Card 37

**Q:** Why should a network indicator be clearly visible in a dApp's user interface?

**A:** So users always know which network they are currently operating on.

---

## Card 38

**Q:** What mechanism should be implemented for automated processes to prevent abuse or resource exhaustion?

**A:** Rate limiting.

---

## Card 39

**Q:** Which technology is used to monitor Stellar account activity in real-time through a streaming API?

**A:** Horizon SSE (Server-Sent Events).

---

## Card 40

**Q:** Which external service provides a full public audit trail for any Stellar address?

**A:** Stellar Expert (stellarexpert.org).

---

## Card 41

**Q:** Concept: Stroop

**A:** Definition: The smallest unit of Stellar, where 1 XLM is equal to 10,000,000 stroops.

---

## Card 42

**Q:** Concept: Timebound

**A:** Definition: A transaction expiry window that prevents a transaction from being replayed indefinitely.

---

## Card 43

**Q:** Concept: Cold storage

**A:** Definition: Offline key storage, such as a hardware wallet, used for protecting high-value keys like the Issuer key.

---

## Card 44

**Q:** What integer type is used in Soroban for token amounts to prevent precision issues?

**A:** i128

---

## Card 45

**Q:** What action should a Node.js configuration module take if a required secret key is missing from environment variables?

**A:** It should throw an informative error message.

---

## Card 46

**Q:** What is the recommended timeout duration for a Stellar transaction to prevent it from hanging indefinitely?

**A:** Approximately 30 seconds.

---

## Card 47

**Q:** In monitoring, what should trigger an automated alert from your monitoring service?

**A:** Any payment that exceeds a specific predefined threshold amount.

---

## Card 48

**Q:** Why is it considered a best practice to link to Stellar Expert within a dApp UI?

**A:** It builds trust by providing users with full transparency and a public audit trail.

---

## Card 49

**Q:** What is the primary difference in data persistence between Stellar Testnet and Mainnet?

**A:** Testnet resets periodically, while Mainnet maintains a permanent history.

---

## Card 50

**Q:** In the pre-mainnet checklist, what must be done regarding transaction error handling?

**A:** Error handling must cover every known failure mode and result code.

---

## Card 51

**Q:** Which file must be added to .gitignore to ensure secret keys are not committed to version control?

**A:** The .env file.

---

## Card 52

**Q:** How should a robust error handler present Horizon result codes to a user?

**A:** It should map the codes to user-friendly messages rather than showing technical codes.

---

## Card 53

**Q:** What occurs if a Soroban contract function attempts to change state without calling require_auth()?

**A:** The function is vulnerable to unauthorized state changes by any caller.

---

## Card 54

**Q:** What specific check should be performed on a Stellar amount before it is processed?

**A:** Verification that it is a positive number.

---

## Card 55

**Q:** In the context of Stellar monitoring, what does 'SSE' stand for?

**A:** Server-Sent Events.

---

## Card 56

**Q:** What is the result of using 'checked arithmetic' if an overflow occurs?

**A:** The operation will return an error or panic rather than allowing a silent overflow.

---

## Card 57

**Q:** What should a monitoring service do if its Horizon SSE stream disconnects?

**A:** It should be designed to reconnect automatically.

---

## Card 58

**Q:** Which key pair is typically used for day-to-day operations and should maintain a minimal balance?

**A:** The hot wallet key.

---

## Card 59

**Q:** According to the Pre-Mainnet Checklist, how should contracts be audited?

**A:** Through a vibecoded security review using Claude Code.

---

## Card 60

**Q:** What is the byte limit for a Stellar memo field?

**A:** 28 bytes.

---
