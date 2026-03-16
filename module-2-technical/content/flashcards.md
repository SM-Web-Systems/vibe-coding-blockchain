# Blockchain Flashcards

## Card 1

**Q:** What is the exact duration of a 'slot' in Ethereum's Proof-of-Stake consensus?

**A:** 12 seconds.

---

## Card 2

**Q:** How many slots comprise a single 'epoch' in the Ethereum network?

**A:** 32 slots.

---

## Card 3

**Q:** Which specific protocol component provides 'liveness' in the Gasper consensus mechanism?

**A:** LMD GHOST.

---

## Card 4

**Q:** Which protocol component provides 'finality' in Ethereum's Gasper consensus mechanism?

**A:** Casper FFG.

---

## Card 5

**Q:** In Ethereum consensus, the combination of LMD GHOST and Casper FFG is known as _____.

**A:** Gasper.

---

## Card 6

**Q:** What is the minimum initial stake required to operate a single validator on Ethereum?

**A:** 32 ETH.

---

## Card 7

**Q:** Term: Equivocation.

**A:** Definition: A validator sending two contradictory messages, such as proposing two different blocks for the same slot.

---

## Card 8

**Q:** What is the primary consequence for a validator caught equivocating in a Proof-of-Stake system?

**A:** Slashing (ejection from the validator set and a fine of their stake).

---

## Card 9

**Q:** What is the function of an 'attestation' in Ethereum's consensus process?

**A:** It is a validator's vote for the head of the chain and for specific checkpoints.

---

## Card 10

**Q:** What metric is used to measure network health based on the percentage of validators submitting votes per epoch?

**A:** Attestation participation rate (or Voting Participation).

---

## Card 11

**Q:** In Proof-of-Stake jargon, the ability to identify and punish participants who violate protocol rules is called _____ safety.

**A:** Accountable.

---

## Card 12

**Q:** According to the Bagaria et al. source material, a natural longest chain PoS protocol is secure against an adversary with less than what fraction of stake?

**A:** $\frac{1}{1+e}$

---

## Card 13

**Q:** What is the 'nothing-at-stake' problem in Proof-of-Stake consensus?

**A:** The lack of intrinsic cost for validators to sign or mine on every possible fork simultaneously.

---

## Card 14

**Q:** How does Proof-of-Work (PoW) naturally mitigate the nothing-at-stake problem?

**A:** By requiring miners to allocate finite physical resources (hashing power) to a single chosen chain.

---

## Card 15

**Q:** A PoS protocol is defined as $W$-predictable if a miner knows their eligibility to propose a block how many blocks in advance?

**A:** $W$ blocks.

---

## Card 16

**Q:** Why is high predictability considered a serious security risk in Proof-of-Stake protocols?

**A:** It enables targeted bribery attacks and predictable selfish mining.

---

## Card 17

**Q:** In the $c$-Nakamoto-PoS protocol, what does the parameter $c$ represent?

**A:** The frequency at which the common source of randomness is updated.

---

## Card 18

**Q:** What is the purpose of the $s$-truncation fork choice rule in dynamic stake protocols?

**A:** To prevent long-range attacks by comparing chain density within a specific window of $s$ blocks.

---

## Card 19

**Q:** What is 'economic finality' in the context of Ethereum's Proof-of-Stake?

**A:** A guarantee that a finalized block cannot be reverted without burning at least $1/3$ of the total staked Ether.

---

## Card 20

**Q:** What is a 'grinding' attack in a Proof-of-Stake system?

**A:** An attacker attempting to manipulate the source of randomness to favor their own future leader elections.

---

## Card 21

**Q:** The Ethereum 2026 upgrade known as **Glamsterdam** focuses primarily on _____.

**A:** Execution efficiency and protocol-level proposer-builder separation (PBS).

---

## Card 22

**Q:** Which 2026 Ethereum upgrade is expected to implement Verkle Trees to reduce node storage overhead?

**A:** Hegota.

---

## Card 23

**Q:** What is the primary goal of Solana's **Alpenglow** upgrade scheduled for 2026?

**A:** A full rewrite of the consensus and block propagation layers to achieve sub-200ms finality.

---

## Card 24

**Q:** Polygon's **AggLayer** is designed to solve what major issue in the blockchain ecosystem?

**A:** Liquidity and state fragmentation between different chains.

---

## Card 25

**Q:** The Sui **S2** roadmap aims to provide gas-free transfers for which type of asset?

**A:** Stablecoins.

---

## Card 26

**Q:** What property of a cryptographic hash function ensures it is impossible to find the original input from its output?

**A:** Preimage resistance.

---

## Card 27

**Q:** Term: Collision Resistance.

**A:** Definition: The property that it is computationally infeasible to find two distinct inputs that produce the same hash output.

---

## Card 28

**Q:** Which hashing algorithm is used by the Ethereum network (modified SHA-3)?

**A:** Keccak-256.

---

## Card 29

**Q:** What data structure allows for the efficient verification of transaction integrity within a block using a single root hash?

**A:** Merkle tree.

---

## Card 30

**Q:** In asymmetric cryptography, which key is shared openly and used for encryption or signature verification?

**A:** Public key.

---

## Card 31

**Q:** Why is Elliptic Curve Cryptography (ECC) preferred over RSA for digital signatures in many blockchains?

**A:** It provides strong security with relatively short key lengths, increasing efficiency.

---

## Card 32

**Q:** What cryptographic mechanism ensures that a sender cannot deny having authorized a transaction?

**A:** Digital signatures (providing non-repudiation).

---

## Card 33

**Q:** What is the primary drawback of symmetric cryptography for core blockchain operations in a public network?

**A:** The challenge of securely distributing the single shared secret key to all participants.

---

## Card 34

**Q:** What is a '51% attack' in a distributed ledger system?

**A:** An attack where an entity controls the majority of the network's consensus power to manipulate the chain.

---

## Card 35

**Q:** How does quantum computing pose a threat to current blockchain security?

**A:** Quantum algorithms like Shor's algorithm could break current asymmetric encryption (RSA and ECC).

---

## Card 36

**Q:** What is the goal of 'Post-Quantum Cryptography' (PQC)?

**A:** Developing algorithms secure against attacks from both classical and quantum computers.

---

## Card 37

**Q:** What is the role of a Verifiable Random Function (VRF) in Proof-of-Stake protocols?

**A:** To generate a pseudorandom leader election result along with a proof that other nodes can verify.

---

## Card 38

**Q:** Which technology ensures that the contents of past blocks remain immutable even if a node's current key is compromised?

**A:** Key Evolving Signature (KES) schemes.

---

## Card 39

**Q:** What is the IBM Food Trust an example of in the context of blockchain applications?

**A:** Using cryptographic hashing and digital signatures for supply chain traceability and transparency.

---

## Card 40

**Q:** In the MedRec healthcare platform, who holds the authority to grant providers access to medical records via digital signatures?

**A:** The patient.

---

## Card 41

**Q:** What is the 'Genesis Block'?

**A:** The very first block in a blockchain, which has no preceding block hash.

---

## Card 42

**Q:** What are Zero-Knowledge Proofs (ZKPs)?

**A:** Cryptographic methods that allow one party to prove a statement is true without revealing any underlying data.

---

## Card 43

**Q:** Concept: Homomorphic Encryption.

**A:** Definition: A form of encryption that allows computations to be performed on encrypted data without needing to decrypt it first.

---

## Card 44

**Q:** The combination of Votor (for voting) and Rotor (for propagation) is part of which network's 2026 upgrade?

**A:** Solana.

---

## Card 45

**Q:** Polkadot 2.0 introduces 'Agile Coretime,' which shifts the focus from foundations to _____.

**A:** Application-layer growth and flexible resource allocation.

---

## Card 46

**Q:** In Ethereum's consensus model, what happens to the chain if Casper FFG is unable to finalize blocks?

**A:** The chain continues to grow via the LMD GHOST mechanism (prioritizing liveness).

---

## Card 47

**Q:** What is 'equivocation' in the context of Proof-of-Stake?

**A:** Proposing or voting for two contradictory versions of the blockchain for the same time slot.

---

## Card 48

**Q:** Which hashing algorithm acts as the foundation for the Bitcoin network?

**A:** SHA-256.

---

## Card 49

**Q:** Why is 'key management' considered a significant limitation for blockchain users?

**A:** Losing a private key results in the irreversible loss of access to all associated digital assets.

---

## Card 50

**Q:** In the semi-synchronous model, what is the 'bounded network delay' parameter typically denoted as?

**A:** $\Delta$ (Delta).

---

## Card 51

**Q:** What is the 'balance attack' on greedy protocols?

**A:** An adversarial strategy that balances the length of two forks to prevent honest nodes from converging on one chain.

---

## Card 52

**Q:** What specific component of the Solana upgrade is designed to reduce token program resource usage by 98%?

**A:** SIMD-0266.

---

## Card 53

**Q:** The 'Nothing-At-Stake' problem suggests that validators are incentivized to sign _____.

**A:** Every fork or branch of a chain.

---

## Card 54

**Q:** How does Ethereum's 2026 roadmap differ from previous years regarding upgrade frequency?

**A:** It shifts toward smaller, more frequent upgrades (Glamsterdam and Hegota) rather than large, bundled releases.

---

## Card 55

**Q:** In the $c$-Nakamoto-PoS analysis, what is the growth amplification factor of the adversarial tree for $c=1$?

**A:** $e$ (approximately 2.718).

---

## Card 56

**Q:** What does a 'finality gadget' do to an existing block tree?

**A:** It prunes the tree by making branches that compete with a finalized block inaccessible.

---

## Card 57

**Q:** Which cryptographic pillar is primarily responsible for linking one block to another in a chain?

**A:** Hashing algorithms.

---

## Card 58

**Q:** What is the primary function of the 'proposer' in an Ethereum slot?

**A:** To create and share a new block containing state updates and transactions with the network.

---

## Card 59

**Q:** In Ethereum, what is a 'committee' in the context of an epoch?

**A:** A group comprising $1/32$ of the validators tasked with making attestations in a specific slot.

---

## Card 60

**Q:** How does the 'nothing-at-stake' problem potentially enable a double-spend attack?

**A:** An attacker with low stake can win a fork if all other validators are mining/voting on both branches of the fork.

---

## Card 61

**Q:** What is the 'Merkle root'?

**A:** The single cryptographic hash at the top of a Merkle tree that represents all data contained within the tree's leaf nodes.

---

## Card 62

**Q:** Which 2026 roadmap feature is intended to make Polygon a settlement layer for regulated payments?

**A:** The Open Money Stack.

---

## Card 63

**Q:** What is 'preimage resistance' in the context of hash functions?

**A:** The property that it is computationally infeasible to determine the original input $x$ given its hash $H(x)$.

---

## Card 64

**Q:** In Proof-of-Stake, what does 'accountable safety' mean?

**A:** The system can identify and penalize participants whose actions lead to a violation of safety (finality).

---
