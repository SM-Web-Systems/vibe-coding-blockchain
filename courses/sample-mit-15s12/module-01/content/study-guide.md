# Module 01 Study guide: Money & Ledgers

## Key concepts at a glance

| Concept | In one line |
|---|---|
| The riddle | Move value peer to peer with no trusted central intermediary |
| Blockchain | Time-stamped, append-only, auditable log |
| Consensus | Rule for who appends the next block |
| Money | Medium of exchange, store of value, unit of account |
| Finance | Moves, allocates and prices money and risk |
| Cost of trust | What we pay to rely on others to keep records honest |

## Definitions

- **Cryptography** — communication in the presence of adversaries.
- **Hash function** — a function used to link blocks, compress data and reveal tampering.
- **Digital signature** — proof of consent made with a private key and checked with a public key.
- **Consensus protocol** — the rule that decides who appends the next block.
- **Byzantine Generals problem** — reaching agreement when some participants cannot be trusted.
- **Permissioned blockchain** — a ledger that only a known, chosen set of participants may update.
- **Permissionless blockchain** — a ledger open to unknown participants, secured by incentives.
- **Economic rent** — income earned from holding a privileged position, such as the neck of the hourglass.
- **Fiat currency** — money issued by a state; studied further in the next session.

## Frameworks & formulas

**Three ingredients of a blockchain:** append-only log, cryptography (hashes and signatures), consensus.

**Lessig's four forces:** technology, markets, law, social norms.

**Public policy triad:** illicit activity, financial stability, investor protection.

**The duck test:** regulate by what a thing does, then check the words of the statute.

**Throughput gap (2018 figures):** $\dfrac{100{,}000\ \text{tx/s needed}}{7\ \text{tx/s Bitcoin}} \approx 14{,}000$.

## Common misconceptions

- *"Satoshi Nakamoto invented blockchain."* Time-stamped append-only logs go back to the early 1990s; Bitcoin solved agreement without a trusted party.
- *"There was no electronic money before Bitcoin."* Most payments were already electronic.
- *"Every blockchain needs a cryptocurrency."* Permissioned systems do not need a native currency.
- *"Decentralization is always cheaper."* It lowers some verification costs and raises others.
- *"This course is about trading crypto."* It is about fundamentals, economics and use cases.

## Worked example

A group of five banks wants a shared record of trades between them.

1. **Who writes?** All five are known, so a permissioned ledger is possible.
2. **Is there a trusted operator?** If all five accept one, an ordinary database may be enough.
3. **What must be verifiable?** Signatures show who consented; hashes show nothing was altered.
4. **What can go wrong?** Governance (who upgrades the software), privacy between competitors and interoperability with older systems.
5. **Conclusion.** Use the shared ledger only if the cost of trusting one operator is higher than the cost of running consensus and coordinating upgrades.

## Self-test prompts

- State the riddle Bitcoin set out to solve in one sentence.
- Explain what each of hashes, signatures and consensus contributes.
- Give one example of finance transferring risk rather than money.
- Why might an incumbent adopt blockchain ideas without giving up control?
- Apply the duck test to a token sold to fund a new project.

## Further reading

MIT readings for Session 1:

- Gensler, "IMF World Bank Comment", *The Banker* (September 2018).
- "[The blockchain catalyst for change](https://voxeu.org/article/blockchain-catalyst-change)", Vox (16 July 2018).

External:

- Satoshi Nakamoto, [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf).
