# Blockchain Flashcards

## Card 1

**Q:** In the context of NFTs, what does 'reading' composability mean?

**A:** Validating blockchain data to verify ownership as a 'gate' for further actions.

---

## Card 2

**Q:** In the context of NFTs, what does 'writing' composability mean?

**A:** Updating the blockchain state to facilitate the transfer of ownership.

---

## Card 3

**Q:** What is the primary technical challenge in enforcing onchain NFT royalties?

**A:** The difficulty in distinguishing between sales and non-sale transfers (like self-transfers or gifts).

---

## Card 4

**Q:** How does a 'blocklist' design enforce NFT royalties?

**A:** It maintains a list of specific smart contract addresses or applications that are prohibited from facilitating transfers.

---

## Card 5

**Q:** What is a major disadvantage of the blocklist model for NFT creators?

**A:** Creators must constantly monitor and reactively add new royalty-circumventing marketplaces to the list.

---

## Card 6

**Q:** How does an 'allowlist' design differ from a blocklist in NFT royalty enforcement?

**A:** It explicitly specifies the only smart contract addresses permitted to facilitate a transfer.

---

## Card 7

**Q:** What is the primary trade-off associated with using an allowlist for NFTs?

**A:** It enforces royalties effectively but substantially limits the NFT's composability with new or unknown applications.

---

## Card 8

**Q:** In the proposed staking-based allowlist model, how would a new marketplace join the list?

**A:** By staking money or resources as a commitment to honor royalties.

---

## Card 9

**Q:** What consequence does a marketplace face in the staking model if it fails to honor royalties?

**A:** The creator can slash the marketplace's stake and remove it from the allowlist.

---

## Card 10

**Q:** In the 'Right of Reclaim' framework, who is defined as the 'asset owner'?

**A:** The wallet that currently holds the NFT.

---

## Card 11

**Q:** In the 'Right of Reclaim' framework, who is defined as the 'title owner'?

**A:** The last wallet to pay a royalty or title transfer fee to the creator.

---

## Card 12

**Q:** What power does the 'title owner' hold in the 'Right of Reclaim' model?

**A:** The ability to reclaim the NFT to their own wallet at any time if the asset owner is different.

---

## Card 13

**Q:** How can an asset owner remove 'reclaim risk' in the Right of Reclaim model?

**A:** By paying a fixed title transfer fee to the creator to become the title owner.

---

## Card 14

**Q:** How does the 'Right of Reclaim' model incentivize buyers to pay royalties during a sale?

**A:** Buyers pay the fee to prevent the seller (who remains the title owner) from reclaiming the NFT after the sale.

---

## Card 15

**Q:** What is an 'exit fee' in the context of Right of Reclaim and NFT wrapping?

**A:** The title transfer fee a wrapper contract must pay to gain title ownership.

---

## Card 16

**Q:** What was the percentage decline in NFT sales volume in Q2 2024 compared to the previous quarter?

**A:** $45\%$.

---

## Card 17

**Q:** According to the HKDCA report, what was the average NFT sale price in June 2024?

**A:** $US\$78$.

---

## Card 18

**Q:** Which blockchain platform peaked at $US\$93$ million in monthly NFT sales despite the Q2 2024 market downturn?

**A:** Solana.

---

## Card 19

**Q:** Which NFT sector maintained stable demand in Q2 2024 due to utility and gameplay enhancements?

**A:** Gaming-related NFTs.

---

## Card 20

**Q:** The South Korean FSC recently moved to reclassify certain NFTs as _____.

**A:** Virtual assets.

---

## Card 21

**Q:** What are the four key functions a blockchain must perform?

**A:** Consensus, data availability, execution, and settlement.

---

## Card 22

**Q:** What is the primary purpose of the 'slashing' mechanism in proof-of-stake?

**A:** To incentivize validators to operate the network properly by confiscating staked tokens for malicious behavior.

---

## Card 23

**Q:** What is the core definition of 'restaking'?

**A:** Repurposing staked tokens to provide security to applications beyond the primary blockchain.

---

## Card 24

**Q:** What specific problem does restaking aim to solve for new decentralized networks?

**A:** Fragmented blockchain security and the high capital cost of bootstrapping a new validator set.

---

## Card 25

**Q:** EigenLayer provides 'security-as-a-service' by pooling the security of which blockchain?

**A:** Ethereum.

---

## Card 26

**Q:** Who are the three participants in the EigenLayer marketplace?

**A:** Restakers, node operators (validators), and actively validated services (AVSs).

---

## Card 27

**Q:** What is 'native restaking' on EigenLayer?

**A:** The process where users directly stake their $ETH$ with EigenLayer rather than using liquid staking tokens.

---

## Card 28

**Q:** Define 'Actively Validated Services' (AVSs) in the EigenLayer ecosystem.

**A:** Services like DA layers or bridges that build on EigenLayer to attract restakers for security.

---

## Card 29

**Q:** What is EigenDA?

**A:** A data availability layer and the first AVS to launch using EigenLayer's pooled security model.

---

## Card 30

**Q:** How does EigenLayer increase the 'Cost of Corruption' (CoC) for an AVS?

**A:** By allowing the AVS to be secured by the sum of pooled capital rather than just its own isolated stake.

---

## Card 31

**Q:** What are the three components of AltLayer's 'restaked rollups'?

**A:** VITAL (verification), MACH (fast finality), and SQUAD (decentralized sequencing).

---

## Card 32

**Q:** What is the 'technical risk' associated with validators in restaking?

**A:** The risk of validators colluding to attack multiple protocols simultaneously.

---

## Card 33

**Q:** What is the 'structural risk' regarding AVSs in EigenLayer?

**A:** AVSs are free to set unique and heterogeneous slashing conditions.

---

## Card 34

**Q:** As of February 2024, approximately what percentage of all $ETH$ was staked?

**A:** $25\%$.

---

## Card 35

**Q:** What is Babylon?

**A:** A Bitcoin staking protocol that leverages Bitcoin's security to enhance PoS chains.

---

## Card 36

**Q:** How does Babylon enable slashing without Bitcoin smart contracts?

**A:** Through advanced cryptography and optimization of the Bitcoin scripting language.

---

## Card 37

**Q:** What feature of Bitcoin does Babylon use to record events from other chains?

**A:** Timestamping (checkpointing).

---

## Card 38

**Q:** What is the role of the 'Babylon Chain' in its three-part architecture?

**A:** It acts as a middle layer aggregator for timestamps from various Cosmos Zones.

---

## Card 39

**Q:** How can Babylon reduce unbonding periods for PoS networks?

**A:** By posting checkpoints to Bitcoin, reducing periods from weeks to a few hours.

---

## Card 40

**Q:** What is Picasso's role in Solana restaking?

**A:** It provides a Restaking Layer on Solana to facilitate IBC-compatibility.

---

## Card 41

**Q:** Which Solana assets are accepted as collateral in Picasso's Restaking Layer?

**A:** Native $SOL$ and $SOL$ LSTs like $jitoSOL$, $mSOL$, and $bSOL$.

---

## Card 42

**Q:** What is a 'Liquid Restaking Token' (LRT)?

**A:** A token issued by a liquid restaking protocol that represents a user's restaked assets while maintaining liquidity.

---

## Card 43

**Q:** How does Ether.fi contribute to Ethereum's decentralization?

**A:** Through 'Operation Solo Staker,' which uses DVT to split validator keys among multiple solo stakers.

---

## Card 44

**Q:** What is Puffer Finance's 'vampire attack' strategy?

**A:** Accepting only $stETH$ (Lido) deposits to later swap them for $ETH$ and natively restake, reducing Lido's dominance.

---

## Card 45

**Q:** What is Puffer Finance's 'Secure-Signer' technology?

**A:** An anti-slashing mechanism backed by an Ethereum Foundation grant.

---

## Card 46

**Q:** Which protocol was the first to support restaking on the BNB Chain using $wBETH$?

**A:** Renzo.

---

## Card 47

**Q:** Kelp DAO's liquid restaking token is known as _____.

**A:** $rsETH$.

---

## Card 48

**Q:** On EigenLayer, what is the 'withdrawal credential' set to for native restaking?

**A:** An EigenLayer smart contract (EigenPod).

---

## Card 49

**Q:** Which AVS focuses on cross-rollup messaging?

**A:** Omni.

---

## Card 50

**Q:** What is the primary risk cited by Vitalik Buterin regarding restaking?

**A:** The potential for 'overloading' Ethereum's consensus by building complex financial systems on top of it.

---

## Card 51

**Q:** What is the 'leaky bucket' problem in NFT blocklists?

**A:** If one circumventing marketplace remains unblocked, a disproportionate share of transactions may flow there.

---

## Card 52

**Q:** What does 'permissioned composability' mean in the context of NFT allowlists?

**A:** Developers must ask for and receive permission from creators to be added to an allowlist before they can interact with the NFT.

---

## Card 53

**Q:** In the 'Right of Reclaim' model, why might a creator trigger a 're-entry fee'?

**A:** To allow an NFT owner to move away from a malicious wrapper contract and back into the official ecosystem.

---

## Card 54

**Q:** What was the total value locked (TVL) in EigenLayer as of February 19, 2024?

**A:** Over $US\$7.5B$.

---

## Card 55

**Q:** How does restaking potentially impact the Ethereum staking ratio?

**A:** By adding another layer of yield, it may incentivize more $ETH$ holders to stake their assets.

---

## Card 56

**Q:** What is the 'control plane' in Babylon's architecture?

**A:** The Babylon Chain, which coordinates between Bitcoin and PoS security consumers.

---

## Card 57

**Q:** In the context of EigenLayer, what is 'Free-market governance'?

**A:** An open market where validators choose which AVS modules to secure based on their own risk/reward analysis.

---

## Card 58

**Q:** Which protocol partnered with Obol Labs to promote solo stakers through DVT?

**A:** Ether.fi.

---

## Card 59

**Q:** What specific asset does Renzo use $ezPoints$ to incentivize?

**A:** $ezETH$.

---

## Card 60

**Q:** Define 'checkpointing' as used by Babylon.

**A:** The process of periodically recording the state of a PoS network on the Bitcoin blockchain.

---

## Card 61

**Q:** What is the main benefit for a rollup using EigenDA instead of Ethereum L1 for data availability?

**A:** Lower transaction costs and higher transaction throughput.

---

## Card 62

**Q:** In Puffer Finance, what percentage of all Ethereum validators has the protocol committed to self-limit at?

**A:** $22\%$.

---

## Card 63

**Q:** What is the 'Guest Blockchain' in Picasso's Solana restaking model?

**A:** A chain deployed inside Solana as a smart contract to provide IBC-compatibility features.

---

## Card 64

**Q:** How many LSTs did EigenLayer accept for restaking after its various cap increases by early 2024?

**A:** 12.

---

## Card 65

**Q:** What is the significance of the 'Ether.fan' NFT project?

**A:** It allows users to stake $ETH$ through an NFT that accrues rewards and boosts loyalty points.

---

## Card 66

**Q:** What is the first AVS designed by Picasso?

**A:** A Solana $\leftrightarrow$ IBC bridge.

---

## Card 67

**Q:** Which entity reclassified NFTs as 'virtual assets' in South Korea?

**A:** The Financial Services Commission (FSC).

---

## Card 68

**Q:** What is the 'dual staking' capability in EigenLayer?

**A:** The ability to secure a protocol using both restaked $ETH$ and the protocol's own native token.

---

## Card 69

**Q:** What was the 'Stage 1' focus of EigenLayer's launch?

**A:** Onboarding stakers and familiarizing them with the restaking interface.

---

## Card 70

**Q:** What is the 'Stage 2' focus of EigenLayer's launch?

**A:** Onboarding operators and launching the first AVS (EigenDA) on testnet.

---

## Card 71

**Q:** What is the 'Stage 3' focus of EigenLayer's launch?

**A:** Onboarding multiple AVSs and adding payment and slashing features.

---

## Card 72

**Q:** What is the 'vampire attack' goal of Puffer Finance?

**A:** To reduce $stETH$ dominance in the LST space.

---

## Card 73

**Q:** How does the Right of Reclaim differ from traditional NFT renting?

**A:** It is a permanent ownership structure where title and asset ownership can be separate, rather than a time-limited lease.

---

## Card 74

**Q:** Which LST protocol is associated with the team behind Kelp DAO?

**A:** Stader Labs.

---

## Card 75

**Q:** In the a16z crypto post, 'composability' primarily refers to which type?

**A:** Writing/transfer composability.

---
