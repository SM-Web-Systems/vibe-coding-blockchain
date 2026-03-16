# Module 8 Capstone: Global Remittance Application Study Guide

This study guide provides a comprehensive overview of the "Vibecode Blockchain" capstone project. It covers the technical architecture, core functionalities, security protocols, and deployment strategies required to build a production-ready Global Remittance decentralized application (dApp) on the Stellar network.

---

## 1. Project Overview and Value Proposition

The Global Remittance dApp is designed to address inefficiencies in the traditional remittance market—a sector exceeding $40 billion where services typically charge 5–10% in fees and require 2–5 days for processing. 

By leveraging the Stellar blockchain, this application achieves:
*   **Speed:** Settlements finalized in approximately 5 seconds.
*   **Cost-Efficiency:** Transactions cost a fraction of a cent.
*   **Currency Conversion:** Real-time conversion between assets (e.g., USDC to BRL) within a single transaction using the Stellar Decentralized Exchange (DEX).

### Core Features
*   **Cross-Border Payments:** Converts USD (USDC) to various global currencies via path payments.
*   **Non-Custodial Authentication:** Uses the Freighter wallet for secure, passwordless login.
*   **Real-Time Data:** Fetches live exchange rates from Stellar DEX order books and streams transaction history via Server-Sent Events (SSE).
*   **Escrow Functionality:** Optional held payments via Soroban smart contracts requiring arbiter approval.

---

## 2. Technical Architecture and Components

The dApp is built using **React + Vite** and utilizes several key libraries including `@stellar/stellar-sdk`, `@stellar/freighter-api`, and `tailwindcss`.

### Key Components and Hooks

| Component/Hook | Functionality |
| :--- | :--- |
| `StellarContext` | Manages the connection to the Horizon and Soroban RPC servers; provides the user's public key and network toggle (Testnet/Mainnet). |
| `useExchangeRate` | A custom hook that utilizes `Server.strictSendPaths()` to find the best conversion path. It updates every 10 seconds to ensure accuracy. |
| `RemittanceForm` | Facilitates user input for send/receive currencies and recipient addresses. It builds and signs `strictSendPayment` transactions. |
| `EscrowPanel` | Interfaces with a Soroban smart contract to handle held payments, allowing arbiters to release or refund funds. |
| `TransactionHistory` | Uses Horizon SSE streaming to provide a real-time feed of the last 20 transactions, including path payment details. |

### The "Vibecoding" Methodology
The development approach focuses on high-level logic and iteration rather than API memorization. This involves:
1.  **Describing** the desired outcome in plain English.
2.  **Reading and understanding** generated code.
3.  **Verifying** logic and security standards.
4.  **Iterating** for continuous improvement.

---

## 3. Security and Transaction Integrity

Security is a primary focus of the capstone project, applying best practices to ensure the safety of user funds and data.

*   **Slippage Protection:** The use of `destMin` (Destination Minimum) in path payments ensures that the recipient receives a guaranteed minimum amount, protecting them from exchange rate volatility during transaction processing.
*   **Input Validation:** All user inputs (amounts, addresses, etc.) must be validated before a transaction is built.
*   **Key Handling:** The application never accepts or stores secret keys; all signing is handled externally by the Freighter wallet.
*   **Transaction Safety:** Every transaction includes a `setTimeout` to prevent indefinite pending states.
*   **Network Visibility:** The UI clearly distinguishes between Testnet (yellow badge) and Mainnet (red badge) to prevent accidental real-money transactions during testing.

---

## 4. Short-Answer Practice Questions

**Q1: What is the primary difference between a traditional remittance and a Stellar-based remittance?**
*Answer:* Traditional remittances are slow (2–5 days) and expensive (5–10% fees), whereas Stellar remittances settle in 5 seconds for a fraction of a cent by utilizing the Stellar DEX for currency conversion.

**Q2: How does the `useExchangeRate` hook determine the best rate for a user?**
*Answer:* It uses Horizon’s `strictSendPaths` to query the Stellar DEX order books for the most efficient conversion path between the selling asset and the buying asset.

**Q3: What role does an "Arbiter" play in the Soroban Escrow feature?**
*Answer:* An arbiter is a trusted third party who must approve the release of held funds to the recipient or authorize a refund to the sender.

**Q4: Why is the `destMin` parameter critical in path payments?**
*Answer:* It provides slippage protection by specifying the minimum amount the recipient must receive. If the exchange rate fluctuates so much that the amount falls below `destMin`, the transaction fails rather than executing at a poor rate.

**Q5: What technology is used to provide the real-time transaction history feed?**
*Answer:* Horizon SSE (Server-Sent Events) streaming is used to push updates to the `TransactionHistory` component.

---

## 5. Essay Prompts for Deeper Exploration

1.  **The Impact of Path Payments on Global Liquidity:** Analyze how Stellar's path payment system (specifically `strictSendPayment` and `strictReceivePayment`) eliminates the need for users to manually trade assets on an exchange. Discuss how this technology reduces friction for non-technical users in the remittance market.
2.  **Security Foundations in dApp Development:** Evaluate the importance of non-custodial wallet integration (like Freighter) and input validation in blockchain applications. Why is it considered a critical security failure for a web-based dApp to handle a user's secret key directly?
3.  **The Evolution of the Developer Role through Vibecoding:** Discuss how the "vibecoding" approach (describe, read, verify, iterate) shifts the developer's focus from syntax and rote memorization to architectural design and security auditing. How does this skill set apply across different blockchain frameworks?

---

## 6. Glossary of Key Terms

| Term | Definition |
| :--- | :--- |
| **Anchor** | Financial institutions that act as bridges between fiat currencies and the Stellar blockchain. |
| **destMin** | The minimum amount a recipient must receive in a path payment; used for slippage protection. |
| **Escrow** | A financial arrangement where a payment is held by a third party (or smart contract) until specific conditions are met. |
| **Path Payment** | A Stellar operation that allows a user to send one asset and have the recipient receive another, with conversion happening automatically via the DEX. |
| **Portfolio Project** | A high-quality, deployable application used to demonstrate a developer's skills to potential employers. |
| **Remittance** | The process of sending money (often across international borders) as a payment or gift. |
| **Slippage** | The difference between the expected price of a trade and the actual price at which the trade is executed. |
| **strictReceivePayment** | A path payment where the sender specifies the exact amount the recipient must receive. |
| **strictSendPayment** | A path payment where the sender specifies the exact amount they wish to send. |
| **USDC** | A USD-pegged stablecoin issued by Circle, available on the Stellar network. |