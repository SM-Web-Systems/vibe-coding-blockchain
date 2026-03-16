# Bitcoin Flashcards

## Card 1

**Q:** What three properties constitute the 'Blockchain Trilemma' that developers aim to balance?

**A:** Scalability, decentralization, and security.

---

## Card 2

**Q:** How does 'probabilistic finality' function in most blockchain networks?

**A:** The likelihood of a transaction being reversed decreases exponentially as more blocks are added to the chain.

---

## Card 3

**Q:** What is the primary drawback of Layer One scaling solutions like Hard Forks or Segregated Witness?

**A:** They require fundamental amendments to the blockchain infrastructure, often incurring high costs or security risks.

---

## Card 4

**Q:** The technique of segmenting a blockchain into several storage clusters to improve scaling is known as _____.

**A:** Sharding

---

## Card 5

**Q:** What is the primary purpose of the Lightning Network (LN) in the Bitcoin ecosystem?

**A:** To alleviate transaction processing burdens from the main blockchain by conducting them off-chain.

---

## Card 6

**Q:** In the Lightning Network, in which three specific cases must a user contact the main blockchain?

**A:** Opening a channel, closing a channel, and resolving a dispute.

---

## Card 7

**Q:** Concept: Payment Channel Network (PCN)

**A:** Definition: An evolved scaling solution that concatenates multiple available channels to form indirect payment paths between participants.

---

## Card 8

**Q:** What is the role of 'micropayment splitting' in Payment Channel Networks?

**A:** It divides large transaction amounts into smaller segments to utilize existing channel capacities efficiently.

---

## Card 9

**Q:** Which mechanism connects a Sidechain to the main Bitcoin blockchain to enable token transfers?

**A:** A two-way peg mechanism.

---

## Card 10

**Q:** What is the 'Simplified Payment Verification' (SPV) method for sidechains?

**A:** A method allowing lightweight clients to verify transactions using Merkle tree proofs without downloading the entire blockchain.

---

## Card 11

**Q:** In Cross-Chain communication, what is the function of the 'Notary Scheme'?

**A:** Notaries monitor multiple blockchains and execute corresponding transactions on one chain when events occur on another.

---

## Card 12

**Q:** How does the 'Cosmos' network achieve interoperability between independent blockchains?

**A:** It uses a bridge-hub model where each 'zone' shares state updates with a central hub.

---

## Card 13

**Q:** What are the two core conditional components of a Hashed Time Locked Contract (HTLC)?

**A:** Hash Locks (HL) and Time Locks (TL).

---

## Card 14

**Q:** Which state replacement technique uses an incrementing counter where a higher number denotes a more recent state?

**A:** Replace by Version (RbV).

---

## Card 15

**Q:** In state channels, what distinguishes a 'Command Dispute' from a 'Closure Dispute'?

**A:** A command dispute executes specific commands on the parent chain and then resumes off-chain operation, while a closure dispute ends the channel.

---

## Card 16

**Q:** What is a major limitation of unidirectional payment channels compared to bidirectional ones?

**A:** They lack a mechanism to refund remaining amounts to the sender and only allow one-way fund flow.

---

## Card 17

**Q:** In the context of PCN efficiency, what does 'Atomicity' guarantee?

**A:** That all segments of a payment are either fully delivered or the entire process fails, preventing reserved capacity from being stuck.

---

## Card 18

**Q:** What is 'Counterparty Risk' in a Payment Channel Network?

**A:** The possibility that a participant will default on their obligations or fail to respond within a time window.

---

## Card 19

**Q:** How does the 'Hashlock' (HL) condition in an HTLC restrict spending?

**A:** It prevents funds from being spent until the specific preimage data that produces a target hash is revealed.

---

## Card 20

**Q:** Why is 'Source Routing' in PCNs considered a privacy risk for users?

**A:** The sender has full knowledge of nodes and paths, which can disclose relationships and transaction values if similar hash locks are used.

---

## Card 21

**Q:** Concept: Value Privacy (VP) in Layer Two

**A:** Definition: Ensuring payment history balances are confidential to prevent external observers from accessing sensitive financial information.

---

## Card 22

**Q:** What is the primary objective of a 'Flood&Loot' attack on the Bitcoin blockchain?

**A:** To flood the network with invalid states so that valid disputes cannot be resolved before their time-locks expire.

---

## Card 23

**Q:** How does 'Collateral Locking' negatively impact PCN efficiency?

**A:** Long routing paths with high fees lock up channel capacities for extended periods, reducing overall channel availability.

---

## Card 24

**Q:** What is the hard-coded maximum supply of Bitcoin defined by Satoshi Nakamoto?

**A:** $21$ million BTC.

---

## Card 25

**Q:** How often does a Bitcoin 'halving' event occur in terms of block count?

**A:** Every $210,000$ blocks.

---

## Card 26

**Q:** Approximately how long does it take to add a new block to the Bitcoin blockchain?

**A:** $10$ minutes.

---

## Card 27

**Q:** What happens to the 'block subsidy' portion of mining rewards once the $21$ million cap is reached?

**A:** It drops to zero, making miners entirely dependent on transaction fees.

---

## Card 28

**Q:** According to industry estimates, approximately how many Bitcoins are considered permanently lost or inaccessible?

**A:** Between $3$ and $4$ million BTC.

---

## Card 29

**Q:** Why does the Bitcoin protocol use a 'difficulty adjustment' mechanism?

**A:** To ensure that block generation remains at roughly $10$ minutes regardless of changes in total network hash rate.

---

## Card 30

**Q:** Concept: Satoshis

**A:** Definition: The smallest unit of Bitcoin, where one BTC is divisible into $100$ million units.

---

## Card 31

**Q:** What is a 'burn address' in the context of cryptocurrency?

**A:** An address for which the private key is unknown, used to permanently remove coins from circulation.

---

## Card 32

**Q:** In Public-Key Cryptography (PKC), which key must be shared to receive funds?

**A:** The Public Key.

---

## Card 33

**Q:** What is the function of a 'Private Key' in a Bitcoin transaction?

**A:** It is used to digitally sign a transaction to prove ownership and authorize the spending of funds.

---

## Card 34

**Q:** Why are PKC mathematical functions referred to as 'trapdoor functions'?

**A:** They are easy to compute in one direction but practically impossible to reverse engineer without the 'key'.

---

## Card 35

**Q:** What does a 'Digital Signature' prove to nodes on the blockchain network?

**A:** That the transaction was authorized by the owner of the private key and has not been modified.

---

## Card 36

**Q:** Where are 'Private Keys' actually stored in a non-custodial setup?

**A:** They are stored in a cryptocurrency wallet (software or hardware) rather than on the blockchain itself.

---

## Card 37

**Q:** What is the primary risk of using a 'Custodial' exchange for Bitcoin storage?

**A:** The user does not control their private keys and must trust the institution's security and solvency.

---

## Card 38

**Q:** The list of words used to back up or recover a cryptocurrency wallet's private keys is called a _____.

**A:** Mnemonic phrase (or Seed phrase)

---

## Card 39

**Q:** What is 'Self-Custody' in the context of digital assets?

**A:** The practice of an individual managing their own private keys to ensure direct ownership and control.

---

## Card 40

**Q:** How does a 'Hardware Wallet' protect private keys from online threats?

**A:** It stores keys in an isolated environment and signs transactions offline, never exposing the keys to the internet.

---

## Card 41

**Q:** What is the '51% Attack' in a Proof-of-Work network?

**A:** An attack where an entity controls more than half the mining power, allowing them to reorganize recent transactions or attempt double-spends.

---

## Card 42

**Q:** In the Bitcoin ecosystem, what is the role of a 'Full Node'?

**A:** To independently verify and validate all blocks and transactions against the network's consensus rules.

---

## Card 43

**Q:** What is an 'ASIC' (Application-Specific Integrated Circuit) in Bitcoin mining?

**A:** Specialized hardware designed solely for high-efficiency cryptographic hashing to secure the network.

---

## Card 44

**Q:** Which network layer is ideal for frequent, small-value transactions (micropayments)?

**A:** The Lightning Network (Layer Two).

---

## Card 45

**Q:** Which network layer is best suited for large-value, time-insensitive transactions requiring maximum security?

**A:** The Bitcoin Mainnet (On-chain/Layer One).

---

## Card 46

**Q:** What is the theoretical throughput (TPS) capacity of the Lightning Network?

**A:** Millions of transactions per second.

---

## Card 47

**Q:** What is 'Mining Difficulty' as it relates to network security?

**A:** An adjustable parameter that ensures the cost of attacking the network scales with the total available computing power.

---

## Card 48

**Q:** What is the lesson of the 'Stefan Thomas' IronKey case regarding private key management?

**A:** That without a password or backup, funds stored with a hardware-encrypted private key can be lost forever after failed attempts.

---

## Card 49

**Q:** In the Bitcoin halving schedule, what was the block reward reduced to in 2024?

**A:** $3.125$ BTC.

---

## Card 50

**Q:** How does 'Dust' transactions contribute to a lower real circulating supply of Bitcoin?

**A:** Amounts are so small that the cost to move them exceeds their value, leaving them effectively stuck and idle.

---

## Card 51

**Q:** What is the 'SeedSigner' project's approach to hardware wallet security?

**A:** It is an open-source, DIY project that uses a completely offline device (like a Raspberry Pi) to sign transactions via QR codes.

---

## Card 52

**Q:** Concept: Air-gapped wallet

**A:** Definition: A device or computer that is never connected to the internet or any other network to prevent remote digital theft.

---

## Card 53

**Q:** In a Payment Channel Network, why is 'Channel Rebalancing' necessary?

**A:** To restore capacity to one side of a channel after it has been depleted by transactions, preventing channel closure.

---

## Card 54

**Q:** What is 'Relationship Anonymity' (RA) in Payment Channel Networks?

**A:** The requirement that concurrent payments within a round cannot be distinguished from each other by nodes in the path.

---

## Card 55

**Q:** What is the primary function of miners in the 'Proof-of-Work' consensus mechanism?

**A:** To solve complex mathematical puzzles to validate transaction blocks and secure the blockchain database.

---

## Card 56

**Q:** How does Bitcoin mimic the scarcity of precious metals like gold?

**A:** By having a fixed supply cap and a programmed issuance rate that decreases over time.

---

## Card 57

**Q:** Under what condition will the last Bitcoin be mined in the year $2140$?

**A:** After approximately $32$ total halving events have occurred since the network's launch.

---

## Card 58

**Q:** What is the role of 'Watchtowers' in the Lightning Network?

**A:** Third-party services that monitor the blockchain for fraudulent channel closures on behalf of offline participants.

---

## Card 59

**Q:** Which scaling solution removes transaction signatures from the main block data to increase storage space?

**A:** Segregated Witness (SegWit).

---

## Card 60

**Q:** In state replacement, what does 'Replace by Revocation' (RbR) require participants to do?

**A:** To revoke a previously submitted state by proposing a newer one within a specific on-chain time window.

---

## Card 61

**Q:** What is 'Analytical Attack' in the context of Payment Channel Networks?

**A:** An attack where an adversary uses node information to deanonymize transaction flows and violate privacy.

---

## Card 62

**Q:** Concept: Hashing

**A:** Definition: The process of encrypting transactional data into a randomized string of letters and numbers to protect privacy and integrity.

---

## Card 63

**Q:** What is the 'Wormhole Attack' in a Payment Channel Network?

**A:** An attack where malicious intermediate nodes collude to steal fees by skipping honest nodes in the payment path.

---

## Card 64

**Q:** How does 'Multisig' (Multi-signature) improve Bitcoin inheritance planning?

**A:** It requires multiple keys to authorize a spend, allowing keys to be distributed between the owner, a beneficiary, and a security service.

---

## Card 65

**Q:** What determines the priority of a transaction in the Bitcoin mainnet mempool?

**A:** The amount of transaction fees offered to the miners.

---

## Card 66

**Q:** What is the significance of the year $2026$ in the Bitcoin supply timeline?

**A:** It is the estimated year when $20$ million Bitcoins (approximately $95\%$) will have been mined.

---

## Card 67

**Q:** In the Bitcoin whitepaper, Satoshi Nakamoto proposed a solution to the _____ problem using a peer-to-peer network.

**A:** Double-spending

---

## Card 68

**Q:** What is the 'Longest Chain Rule' in Bitcoin consensus?

**A:** The rule that nodes follow the chain representing the greatest accumulated proof-of-work as the valid version of history.

---

## Card 69

**Q:** How does the 'Lightning Network' improve scalability without changing Bitcoin's core infrastructure?

**A:** By using a cryptographic protocol layer built 'atop' the blockchain that inherits its security properties.

---

## Card 70

**Q:** What is 'Relationship Anonymity' in PCN privacy measures?

**A:** The principle that identities must be concealed during payment processing even when transaction values are known.

---

## Card 71

**Q:** What is 'Hash Rate' a measure of in a Proof-of-Work network?

**A:** The total amount of computing power being used to solve cryptographic puzzles and secure the network.

---

## Card 72

**Q:** How does the 'Tangem' wallet differ from a traditional screen-based hardware wallet?

**A:** It is a card-based signer that uses NFC to communicate with a mobile device for signing transactions.

---

## Card 73

**Q:** What is 'Epistemic Capital' as defined in the Klyrox Protocol?

**A:** The financialization of reputation into a quantifiable asset class used to incentivize truthful content publication.

---

## Card 74

**Q:** In the Lightning Network, what happens if a node goes offline unexpectedly?

**A:** There is a small risk of funds loss if a counterparty submits an outdated channel state and the offline node cannot dispute it.

---

## Card 75

**Q:** What is the 'Digital Gold' narrative for Bitcoin based on?

**A:** Its properties of scarcity, durability, portability, and mathematical resistance to inflation.

---
