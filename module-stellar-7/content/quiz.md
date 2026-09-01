# Stellar Quiz

## Question 1
In the context of the Vibecoding security mindset, why is security considered a 'first-class concern' in blockchain compared to traditional web development?

- [ ] Public keys must be kept hidden from the public to prevent history tracking.
- [ ] Traditional web development lacks any form of rollback or backup mechanisms.
- [ ] Smart contracts can be patched easily using a database update.
- [x] Transactions are irreversible and funds are permanently lost if sent to the wrong address.

**Hint:** Think about whether mistakes can be undone or if there is a 'reset' button in decentralized systems.

## Question 2
When following the Vibecoding security workflow with Claude Code, which step is recommended immediately after building a feature?

- [ ] Delete the codebase and start over to ensure the logic is fresh.
- [ ] Immediately deploy the feature to the Stellar Mainnet to test real-world scalability.
- [x] Ask Claude Code to review the code for security vulnerabilities like missing auth checks or integer overflows.
- [ ] Hardcode the secret keys into the source code to ensure the automated tests pass.

**Hint:** This step involves using an AI assistant to audit the logic for potential flaws.

## Question 3
What is the 'Cardinal Rule' of Stellar development concerning key management?

- [ ] Always store secret keys in a publicly accessible git repository for transparency.
- [ ] Secret keys should only be shared with the development team via encrypted email.
- [x] NEVER store, transmit, or handle a user's secret key.
- [ ] Users should provide their secret keys directly to the dApp frontend for faster signing.

**Hint:** This rule focuses on the one piece of information that grants total control over an account.

## Question 4
Which key management pattern is recommended for an 'Issuer' key that generates new tokens?

- [ ] Keep the issuer key in the browser's local storage for easy access by the user.
- [ ] Use the same key for issuing, distributing, and day-to-day hot wallet operations.
- [ ] Hardcode the issuer key into the environment variables of the frontend application.
- [x] Store the key offline in cold storage or a hardware wallet and use it only when minting.

**Hint:** Consider the difference between 'hot' online keys and 'cold' offline storage.

## Question 5
When performing input validation for a Stellar transaction, what is the maximum number of decimal places allowed for an amount?

- [ ] 18
- [ ] 2
- [ ] 0
- [x] 7

**Hint:** Recall the precision used by the smallest unit of Stellar currency, the stroop.

## Question 6
In Soroban contract development, why is it critical to use checked arithmetic, such as `checked_add()`?

- [ ] To increase the transaction speed by bypassing the need for complex verification.
- [ ] To ensure that the contract can be initialized more than once by different admins.
- [ ] To convert token amounts from i128 to standard floating-point numbers automatically.
- [x] To prevent silent integer overflows that could allow an attacker to create or steal funds.

**Hint:** Consider what happens if a calculation results in a number larger than the variable type can hold.

## Question 7
Which Soroban function must be included in every state-changing function to ensure the caller has authorized the operation?

- [ ] validate\_signer()
- [x] require\_auth()
- [ ] check\_permissions()
- [ ] verify\_account()

**Hint:** This function is the primary gatekeeper for security in smart contract mutations.

## Question 8
What is the primary purpose of setting a 'Timebound' (e.g., `setTimeout(30)`) on a Stellar transaction?

- [x] It prevents the transaction from being valid indefinitely if it fails to submit immediately.
- [ ] It automatically increases the transaction fee if the network is congested.
- [ ] It encrypts the memo for the duration of the timeout period.
- [ ] It guarantees that the transaction will be processed within 30 seconds by the validators.

**Hint:** Think about how to stop a transaction from 'hanging' or being submitted at an unexpected future time.

## Question 9
How does the Stellar Testnet differ from the Mainnet in terms of account funding?

- [ ] Testnet transactions are private, while Mainnet transactions are visible on Stellar Expert.
- [ ] Mainnet accounts are automatically funded by the Stellar Development Foundation upon creation.
- [x] The Testnet includes a 'Friendbot' that provides free XLM for testing, whereas Mainnet requires real assets.
- [ ] The Testnet charges higher fees in real XLM to discourage spamming by developers.

**Hint:** One network is designed for safe failure, the other for real economic activity.

## Question 10
What is the benefit of using Horizon SSE (Server-Sent Events) for production monitoring?

- [ ] It automatically reverses transactions that exceed a certain threshold amount.
- [ ] It allows the dApp to bypass the need for user signatures on payments.
- [x] It allows a service to subscribe to real-time updates for account activity and payments.
- [ ] It provides an offline backup of the entire Stellar blockchain history.

**Hint:** Focus on the 'real-time' and 'streaming' aspects of the monitoring technology.
