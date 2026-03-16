# Stellar Flashcards

## Card 1

**Q:** How does Stellar asset issuance fundamentally differ from Ethereum token creation?

**A:** Stellar assets are built directly into the protocol and require no smart contract code.

---

## Card 2

**Q:** Which two pieces of information are required to uniquely identify any Stellar asset?

**A:** The Asset Code and the Issuer Public Key.

---

## Card 3

**Q:** What is the alphanumeric character limit for a Stellar Asset Code?

**A:** 1 to 12 characters.

---

## Card 4

**Q:** Why can two assets have the same code (e.g., USD) yet remain distinct on the Stellar network?

**A:** They are distinguished by having different Issuer Public Keys.

---

## Card 5

**Q:** In the standard issuance architecture, what is the primary role of the Issuing Account?

**A:** It creates or mints the tokens and acts as the asset's identity.

---

## Card 6

**Q:** Which account type handles day-to-day operations and distributions to end users?

**A:** The Distribution Account (Hot Wallet).

---

## Card 7

**Q:** Why is it best practice to keep the Issuing Account in cold storage?

**A:** To protect the key that controls the total supply and prevents unauthorized minting.

---

## Card 8

**Q:** What is a Stellar trustline?

**A:** An explicit opt-in by an account to hold and trust a specific issuer's asset.

---

## Card 9

**Q:** How do trustlines protect users from malicious actors?

**A:** They prevent unsolicited airdrops and spam tokens from appearing in a user's wallet.

---

## Card 10

**Q:** Which Stellar operation is used to establish or modify a trustline?

**A:** changeTrust

---

## Card 11

**Q:** What is the maximum numerical trust limit for a Stellar asset trustline?

**A:** 922337203685.4775807

---

## Card 12

**Q:** How much XLM is typically locked as a reserve for each trustline an account establishes?

**A:** 0.5 XLM.

---

## Card 13

**Q:** How does a user recover the XLM reserve locked by a trustline?

**A:** By setting the trustline limit to 0 to remove it.

---

## Card 14

**Q:** What must the Distribution Account do before it can receive tokens from the Issuing Account?

**A:** It must establish a trustline to the Issuing Account for that specific asset.

---

## Card 15

**Q:** How are new tokens technically entered into circulation on Stellar?

**A:** The Issuing Account performs a payment operation of the custom asset to the Distribution Account.

---

## Card 16

**Q:** Which Stellar operation is used to configure account flags and control settings?

**A:** setOptions

---

## Card 17

**Q:** What is the function of the AUTH_REQUIRED asset flag?

**A:** It requires the issuer to approve a user's trustline before they can hold the asset.

---

## Card 18

**Q:** Which asset flag allows an issuer to freeze the asset balance in a specific user's account?

**A:** AUTH_REVOCABLE

---

## Card 19

**Q:** What does the AUTH_IMMUTABLE flag signify to users?

**A:** The asset's control flags and settings are permanent and can never be changed.

---

## Card 20

**Q:** What is the purpose of the CLAWBACK_ENABLED flag?

**A:** It allows the issuer to retrieve tokens from any holder, usually for regulatory compliance.

---

## Card 21

**Q:** Where are all custom Stellar assets automatically available for trading upon creation?

**A:** The Stellar built-in decentralized exchange (DEX).

---

## Card 22

**Q:** Which Stellar operation is used to place a sell order on the decentralized exchange?

**A:** manageSellOffer

---

## Card 23

**Q:** What is a Stellar Path Payment?

**A:** A payment where the sender pays in one asset and the receiver gets another, with Stellar handling the conversion.

---

## Card 24

**Q:** How does an issuer permanently cap the total supply of a token and prevent further minting?

**A:** By setting the issuing account's masterWeight to 0.

---

## Card 25

**Q:** Why is setting the masterWeight to 0 on an issuer account considered a high-risk operation?

**A:** It is irreversible, meaning the account can never perform operations again.

---
