# Blockchain Quiz

## Question 1
In the context of the Ethereum consensus protocol known as 'Gasper', what are the primary roles assigned to LMD GHOST and Casper FFG respectively?

- [ ] LMD GHOST provides finality, while Casper FFG provides slot-by-slot liveness.
- [x] LMD GHOST provides liveness, while Casper FFG provides safety through finality.
- [ ] LMD GHOST handles transaction execution, while Casper FFG manages validator rewards.
- [ ] LMD GHOST determines the validator set, while Casper FFG produces the execution payload.

**Hint:** Think about which component ensures the chain keeps moving and which one makes blocks irreversible.

## Question 2
Time in Ethereum's Proof-of-Stake system is divided into slots and epochs. Which of the following correctly defines these intervals?

- [x] A slot is 12 seconds exactly, and an epoch consists of 32 slots ($6.4$ minutes).
- [ ] A slot is 15 seconds, and an epoch is 64 slots.
- [ ] A slot is 1 second, and an epoch is 100 slots ($1.6$ minutes).
- [ ] A slot is $6.4$ minutes, and an epoch is 12 seconds.

**Hint:** Recall the exact number of seconds in a single block proposal window and how many of those make up a full voting cycle.

## Question 3
The 'nothing-at-stake' problem in Proof-of-Stake consensus refers to which phenomenon?

- [ ] Validators having no ETH to stake because they have been slashed.
- [x] The lack of intrinsic cost for a validator to sign multiple conflicting forks simultaneously.
- [ ] The risk that a validator loses their entire stake due to a hardware failure.
- [ ] The inability of new participants to join the network due to high entry costs.

**Hint:** Consider the difference in physical resources required to mine on multiple chains in PoW versus signing headers in PoS.

## Question 4
In the 2026 Ethereum roadmap, which upgrade is specifically targeted at reducing storage overhead for nodes and addressing technical debt?

- [ ] Glamsterdam
- [x] Hegota
- [ ] Alpenglow
- [ ] Fermi

**Hint:** Look for the upgrade scheduled for the second half of 2026 that focuses on long-term sustainability.

## Question 5
What is the primary technical objective of Solana's 'Alpenglow' upgrade scheduled for 2026?

- [ ] To introduce a native stablecoin called USDsol.
- [x] To reduce transaction finality time to approximately $100$ to $150$ milliseconds.
- [ ] To implement Verkle Trees for state expiration.
- [ ] To enable cross-chain liquidity through AggLayer.

**Hint:** Focus on the transition from the current $12$ second finality to a 'real-time' financial infrastructure target.

## Question 6
According to the analysis by Bagaria et al., the Nakamoto-PoS protocol is secure against all attacks if the adversarial fraction of stake $\beta$ is less than which value?

- [ ] $\frac{1}{2}$
- [x] $\frac{1}{1+e}$
- [ ] $\frac{1}{3}$
- [ ] $\frac{2}{3}$

**Hint:** The value involves a specific mathematical constant related to the growth rate of the Nothing-at-Stake tree.

## Question 7
How does the 's-truncation' rule in dynamic stake PoS protocols prevent long-range attacks?

- [ ] By requiring validators to burn a portion of their stake every $s$ blocks.
- [x] By comparing the creation time of the first $s$ blocks after a fork and choosing the denser chain.
- [ ] By preventing any fork from occurring once $s$ validators have signed a block.
- [ ] By automatically deleting any chain that is more than $s$ blocks shorter than the main chain.

**Hint:** Think about how a node evaluates two competing chains that diverged in the distant past.

## Question 8
Which cryptographic property ensures that it is computationally infeasible to find the original input given only the hash value?

- [ ] Collision resistance
- [x] Preimage resistance
- [ ] Second preimage resistance
- [ ] Non-repudiation

**Hint:** This term refers to the difficulty of going 'backwards' from a digest to the original message.

## Question 9
In the 'c-Nakamoto-PoS' protocol, how does the parameter $c$ influence the system's security and behavior?

- [ ] $c$ determines the number of seconds in a slot.
- [x] $c$ controls how frequently the common source of randomness is updated in the blockchain.
- [ ] $c$ represents the total amount of stake required to become a validator.
- [ ] $c$ dictates the maximum number of blocks that can be finalized in a single epoch.

**Hint:** Consider the relationship between the 'grinding' potency and how often the lottery's seed changes.

## Question 10
What is the primary function of a Merkle Tree within a blockchain block?

- [ ] To encrypt all transactions so that only the block proposer can read them.
- [x] To allow for efficient verification of whether a specific transaction is included in a block without downloading the entire block.
- [ ] To generate the private keys for every user who sent a transaction in that block.
- [ ] To provide a backup of the entire blockchain state at every block height.

**Hint:** Think about how a 'light' client can prove a payment happened without possessing the gigabytes of full chain data.

## Question 11
The Ethereum 2026 upgrade roadmap emphasizes 'engineering maturity'. How does this shift affect the release strategy?

- [ ] Core teams will bundle all changes into one massive 'Grand Update' every two years.
- [x] It involves a faster cadence of smaller, more frequent protocol upgrades to reduce risk.
- [ ] It requires all Ethereum developers to switch to a new high-performance coding language.
- [ ] It mandates that validators must upgrade their hardware every six months to remain in the set.

**Hint:** Consider the frequency and size of the Glamsterdam and Hegota updates.

## Question 12
Which cryptographic challenge is highlighted as the most significant long-term threat to current blockchain asymmetric algorithms like RSA and ECC?

- [ ] Social engineering attacks on private key storage.
- [x] The emergence of large-scale quantum computers capable of running Shor's algorithm.
- [ ] The rapid increase in ASIC efficiency for SHA-256 mining.
- [ ] The centralization of validator nodes in cloud data centers.

**Hint:** Think about a future computing paradigm that changes how quickly certain mathematical problems can be solved.

## Question 13
What occurs during an 'adversary-proof convergence' time in a Proof-of-Stake system?

- [ ] All validators agree to stop producing blocks until the network delay is resolved.
- [x] No chain that an adversary grows from the past can ever catch up to the current longest chain in the future.
- [ ] The network automatically slashes any node that is not synchronized with the genesis block.
- [ ] The total proportion of adversarial stake $\beta$ is reduced to zero by protocol rules.

**Hint:** Think about the point at which a transaction is truly 'set in stone' despite potential hidden chains.

## Question 14
Why is 'equivocation' a punishable offense in Ethereum's Proof-of-Stake system?

- [ ] Because it indicates the validator's node has crashed and is unable to sync.
- [x] Because it involves a validator making two contradictory statements, such as signing two different blocks for the same slot.
- [ ] Because it means the validator has not updated their software to the latest version.
- [ ] Because it allows the validator to claim double the rewards for a single block.

**Hint:** Think about what happens when a single participant says two different things to different parts of the network.

## Question 15
In the context of blockchain security, 'slashing' serves as a deterrent against which of the following?

- [ ] High transaction fees
- [x] Malicious behaviors like double-signing or proposing two blocks in the same slot.
- [ ] Running a node on a consumer-grade laptop.
- [ ] Holding too much ETH in a single validator account.

**Hint:** Focus on the specific actions that undermine the single-chain integrity of the ledger.
