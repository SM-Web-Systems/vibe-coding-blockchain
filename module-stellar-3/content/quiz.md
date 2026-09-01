# Stellar Quiz

## Question 1
Which two pieces of information are required to uniquely identify any custom asset on the Stellar network?

- [ ] Asset Name and Home Domain
- [ ] Asset Code and Transaction Hash
- [ ] Issuer Public Key and Total Supply
- [x] Asset Code and Issuer Public Key

**Hint:** Think about what distinguishes two different tokens that both use the code 'USD'.

## Question 2
What is the primary function of a Stellar 'Trustline'?

- [ ] To increase the security of the Issuing Account
- [ ] To automatically trade XLM for custom tokens
- [ ] To verify the legal identity of the asset issuer
- [x] To allow an account to hold and receive a specific custom asset

**Hint:** Consider how the network prevents a user's wallet from being flooded with unwanted spam tokens.

## Question 3
In the recommended three-account architecture, why is the 'Issuing Account' typically kept in cold storage?

- [ ] To avoid paying high gas fees during daily transactions
- [ ] Because the Issuing Account cannot send tokens to regular users
- [ ] To comply with Stellar's protocol requirement for automated minting
- [x] To protect the secret key that has the power to mint new tokens

**Hint:** Think about the 'blast radius' if the key that can create assets from nothing is stolen.

## Question 4
Which Stellar flag allows an issuer to freeze the tokens held by a specific user for compliance or legal reasons?

- [ ] AUTH_IMMUTABLE
- [ ] CLAWBACK_ENABLED
- [x] AUTH_REVOCABLE
- [ ] AUTH_REQUIRED

**Hint:** This flag relates to the ability to 'revoke' a user's permission to use the token.

## Question 5
To permanently cap the supply of a Stellar asset, what action should the issuer take?

- [ ] Delete all trustlines to the distribution account
- [ ] Set a limit on the changeTrust operation
- [x] Set the masterWeight of the issuing account to 0
- [ ] Enable the AUTH_IMMUTABLE flag on the distribution account

**Hint:** Consider how to make the issuing account's secret key completely useless for future operations.

## Question 6
What happens to a user's XLM balance when they establish a new trustline?

- [ ] A one-time fee of 1.0 XLM is paid to the asset issuer
- [ ] 0.5 XLM is burned and permanently removed from the total supply
- [ ] Nothing, as custom assets do not impact the XLM balance
- [x] 0.5 XLM is locked as a reserve and cannot be spent while the trustline exists

**Hint:** This mechanism is similar to a security deposit for using space on the Stellar ledger.

## Question 7
Which Stellar feature allows a user to send USD and have the recipient automatically receive EUR by utilizing DEX liquidity?

- [ ] Trustline Swaps
- [ ] Atomic Anchoring
- [x] Path Payments
- [ ] ManageSellOffer

**Hint:** Think about a transaction that 'finds a path' through various trading pairs.

## Question 8
What is the maximum length for a Stellar asset code?

- [ ] 8 characters
- [ ] 4 characters
- [ ] 32 characters
- [x] 12 characters

**Hint:** The limit is in the double digits but is less than 15.

## Question 9
True or False: On Stellar, you must deploy a smart contract similar to Ethereum's ERC-20 to create a new token.

- [ ] True
- [x] False

**Hint:** Recall one of the 'unique superpowers' of Stellar mentioned in the text.

## Question 10
Which operation is used to create a new sell order for a custom asset on the Stellar DEX?

- [ ] setOptions
- [ ] createPassiveSellOffer
- [ ] changeTrust
- [x] manageSellOffer

**Hint:** The name of the operation describes the management of a specific type of trade.
