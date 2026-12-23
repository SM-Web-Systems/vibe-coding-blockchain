# Money & Ledgers
subtitle: MIT 15.S12 · Module 01

## Slide: The internet could not pay
- Open protocols connected computers from the 1970s
- The web arrived around 1990
- Early online pizza orders were paid on delivery
source: MIT 15.S12 Session 1 slides, p. 6
notes: Start with the pizza order. You could choose toppings online in 1994, but nobody had worked out how to move money across the network. Payments came later, carried by cryptography and by intermediaries that both sides already trusted.

## Slide: A trail of failed digital cash
- DigiCash, Mondex and CyberCash struggled
- Hashcash and Bit Gold explored new ideas
- M-Pesa and Alipay succeeded with operators
source: MIT 15.S12 Session 1 slides, pp. 8-11
notes: Many clever designs failed before Bitcoin, and several left useful ideas behind. The successful payment services of the 2000s still relied on a company in the middle, which tells us what had not yet been solved.

## Slide: The riddle that remained
layout: quote
> Move value peer to peer without any trusted central intermediary
source: MIT 15.S12 Session 1 slides, p. 12
notes: This one sentence is the thread of the whole course. Satoshi Nakamoto proposed an answer in an email on Halloween 2008. Keep asking, for every use case, whether removing the intermediary is actually worth what it costs.

## Slide: What is a blockchain?
- Time-stamped, append-only log of blocks
- Secured with hashes and digital signatures
- Consensus picks who appends next
source: MIT 15.S12 Session 1 slides, p. 15
notes: Three ingredients, and each answers a different question. Hashes ask whether history was altered. Signatures ask whether the owner consented. Consensus asks which version of the next block everyone will accept.

## Slide: Verification is a trade-off
- Blockchains verifiably move data across networks
- Data can be value or computer code
- Consensus costs more; central trust costs less
source: MIT 15.S12 Session 1 slides, p. 20
notes: Do not treat decentralization as free. The network pays for consensus, and in return users no longer depend on one authority. Whether that trade is good depends on how expensive or risky the authority is.

## Slide: Ten thousand bitcoins for pizza
- May 2010 value: about 41 dollars
- September 2018 value: about 66 million dollars
- First use as a medium of exchange
source: MIT 15.S12 Session 1 slides, pp. 16-19
notes: Laszlo waited several days for someone to accept his offer. The story is fun, but the serious point is that something only works as money when another person will take it in exchange for goods.

## Slide: Money and finance
layout: two-column
### Money
- Medium of exchange
- Store of value
- Unit of account
### Finance
- Moves money and risk
- Allocates capital
- Prices both
source: MIT 15.S12 Session 1 slides, pp. 21-22
notes: Money has three classic roles. Finance does three things to money and to risk. Insurance and swaps are reminders that much of finance transfers risk, and a ledger of who owes what sits under all of it.

## Slide: Why finance is a target
- Finance is 7.5 percent of US GDP
- Payment systems earn large, slow-moving fees
- About 1.7 billion people are unbanked
source: MIT 15.S12 Session 1 slides, p. 23
notes: Gensler pictures finance at the neck of an hourglass, collecting a few grains as trillions pass. Legacy payment systems, counterparty risk and exclusion are openings, although a blockchain is not automatically the best way through them.

## Slide: Hurdles still to clear
- Performance and scalability
- Privacy, security and interoperability
- Governance and unclear policy
source: MIT 15.S12 Session 1 slides, p. 24
notes: Bitcoin handled about seven transactions a second in 2018. Since then, layer 2 networks and proof-of-stake have changed the picture, which is our update, not MIT's. Governance remains hard because no single owner can upgrade the software.

## Slide: Permissioned or permissionless
| Feature | Permissioned | Permissionless |
|---|---|---|
| Participants | Known | Unknown |
| Security | Chosen nodes | Incentives |
| Native currency | Not needed | Needed |
source: MIT 15.S12 Session 1 slides, p. 25
notes: In 2018 the financial sector preferred permissioned systems because it could keep control of who writes. The Australian Stock Exchange planned three nodes that it runs itself. Ask what such a design gains over a shared database.

## Slide: Key takeaways
- The riddle: value without a trusted intermediary
- Blockchain: log, cryptography and consensus
- Money has three roles; finance moves risk
- Separate ground truths from hype
notes: Recap the four points and preview the next session on money, ledgers and Bitcoin. Encourage learners to stay between the maximalists and the minimalists until the evidence moves them one way or the other.
