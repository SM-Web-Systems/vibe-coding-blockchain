# Module 01: Money & Ledgers

> **Course:** MIT 15.S12 Blockchain and Money (Fall 2018) · **Time:** ~90 min · **Level:** Intro

## Learning objectives
- Explain the problem of moving value peer to peer without a central intermediary.
- Describe the parts of a blockchain: append-only log, cryptography and consensus.
- Name the three roles of money and what finance moves, allocates and prices.
- Compare permissioned and permissionless blockchains.
- Assess the main technical, commercial and policy hurdles to adoption.

## Watch the MIT lectures
<!-- lms:youtube EH6vE97qIP4 -->
[![Session 1: Introduction](https://img.youtube.com/vi/EH6vE97qIP4/hqdefault.jpg)](https://www.youtube.com/watch?v=EH6vE97qIP4)

**Session 1: Introduction** — Prof. Gary Gensler · [OCW page](https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/resources/session-1-introduction/) · [Slides (PDF)](https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/2df9beb6b8c842c05a7b749234f5d884_MIT15_S12F18_ses1.pdf) · [Transcript](https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/003b095f92714be7c11e863b0103bdfc_EH6vE97qIP4.pdf)

## 1. The riddle: moving value online

The internet was built in layers of open protocols. Ethernet and TCP/IP, from around 1974, let computers talk to one another. HTTP, around 1990, gave us the web. Yet the early web could not move money. When Pizza Hut began taking orders online in 1994, you could choose your pizza on a screen, but you still paid when it arrived ([07:56](https://www.youtube.com/watch?v=EH6vE97qIP4&t=476s)).

Cryptography closed part of that gap. Gensler describes it as communication in the presence of adversaries, a field that runs from ancient ciphers through the Enigma machine to the public-key methods developed in the 1970s. SSL and TLS put asymmetric cryptography under ordinary web traffic, and card and account payments moved online. PayPal arrived in 1998.

Digital *cash* was harder. The slides list a long line of attempts that failed, including DigiCash, Mondex, CyberCash, e-gold, Hashcash, Bit Gold and B-Money. Some of their ideas were later used by Satoshi Nakamoto. Meanwhile other innovations did work: Alipay in China, and M-Pesa in Kenya, where people had been trading mobile phone minutes as a form of currency.

What remained unsolved was how to move value peer to peer **without a trusted central intermediary**. On 31 October 2008, Satoshi Nakamoto announced "a new electronic cash system that's fully peer-to-peer, with no trusted third party."

> **Key takeaway:** online payments existed before Bitcoin; payments without a trusted middleman did not.

## 2. What is a blockchain?

In Gensler's short version, a blockchain is a **time-stamped, append-only log**: blocks of data are added one after another, creating an auditable database. Three ingredients make it work ([15:37](https://www.youtube.com/watch?v=EH6vE97qIP4&t=937s)).

| Ingredient | What it does |
|---|---|
| Hash functions | Link each new block to earlier ones, compress data and make tampering evident |
| Digital signatures | Use public and private keys so owners can give consent |
| Consensus protocol | Decides who may append the next block |

```mermaid
flowchart LR
  A[Block 1] --> B[Block 2] --> C[Block 3]
  S[Signed transactions] --> C
  P[Consensus protocol] -->|picks who appends| C
```

Satoshi did not invent chained, time-stamped records: work by Stuart Haber and others dates to the early 1990s. What Bitcoin added was an answer to the **Byzantine Generals problem**, the question of how parties who cannot fully trust one another agree on one history. That is why the lecture links blockchain to the *cost of trust*.

A second definition from the lecture is worth keeping: blockchain technology verifiably moves data on a decentralized network. The data may represent value, as with Bitcoin, or computer code, as with smart contracts. Consensus adds some verification costs but lowers others, because users no longer rely on one central authority. It is a trade-off, not a free improvement.

The first famous purchase shows the idea in action. In May 2010, a programmer named Laszlo offered 10,000 bitcoins for two pizzas. They were worth about $41 then; on 5 September 2018 the same coins were worth about $66 million.

> **Key takeaway:** a blockchain is a shared log plus cryptography plus a rule for agreeing on what comes next.

## 3. Money, finance and the hourglass

Students in the lecture name the three classic roles of money:

- **Medium of exchange:** it lets people trade without bartering.
- **Store of value:** it lets people save.
- **Unit of account:** it lets people keep score and state prices.

Finance, in Gensler's framing, **moves, allocates and prices** both money and risk. Insurance, shares and swaps all transfer risk, so finance is never only about money. He pictures finance at the neck of an hourglass: trillions of grains of sand pass through, and whoever sits at the neck can keep a few of them. Economists call that collecting *economic rents*.

The numbers show why newcomers care ([27:34](https://www.youtube.com/watch?v=EH6vE97qIP4&t=1654s)). In the 2018 lecture, finance was about 7.5% of the US economy, roughly $1.5 trillion of revenue, and US payment revenues alone were put at $100–200 billion. Card interchange charges ran at 2.5–3%. About 1.7 billion people worldwide were unbanked.

> **Key takeaway:** where a middleman earns a large fee, there is an opening, whether or not a blockchain is the best tool.

## 4. Hurdles, permissions and policy

The financial sector's objections were concrete: performance and scalability, privacy and security, interoperability, governance, unclear commercial use cases and unsettled public policy. Bitcoin handled about seven transactions a second. Visa handled 20,000 to 70,000, and a modern payment system was said to need about 100,000.

Partly for these reasons, the sector favored **permissioned** blockchains.

| | Permissioned | Permissionless |
|---|---|---|
| Participants | A known set chooses who writes | Unknown; anyone may take part |
| Security | Trust in the chosen nodes | Economic incentives |
| Native currency | Not needed | Needed |
| Example in lecture | Australian Stock Exchange clearing project (three nodes it controls) | Bitcoin |

Public policy has three concerns: guarding against illicit activity, financial stability and protecting the investing public. Gensler, a former chairman of the Commodity Futures Trading Commission, suggests the **duck test**: if it walks like a duck and quacks like a duck, treat it as one. A token that behaves like a security is probably a security.

He also borrows Lawrence Lessig's framework: behaviour is shaped by **technology, markets, law and social norms**. The course stays neither Bitcoin maximalist nor minimalist and aims to separate "ground truths" from hype.

> **Key takeaway:** blockchain may be a catalyst for change, even if incumbents adopt the best parts themselves.

> [!NOTE]
> **Modern Update (2026):** The 2018 lecture predates several shifts. Stablecoins now have dedicated law in major markets, including the EU's MiCA rules (applied during 2024) and the US GENIUS Act (signed July 2025). Ethereum moved from proof-of-work to proof-of-stake in 2022, and much activity runs on "layer 2" networks that settle back to it, which eases some of the scaling limits above. Large asset managers have also issued tokenized funds of real-world assets, such as BlackRock's BUIDL (2024). Check current sources for figures; the 2018 market sizes in this module are historical.

## Summary

The internet could move information long before it could move value without a middleman. Bitcoin combined an append-only log, cryptography and consensus to do that. Money is a medium of exchange, store of value and unit of account; finance moves, allocates and prices money and risk. Real opportunities sit beside real hurdles, so judge each use case critically.

## Check your understanding

1. Which of your own payments rely on a trusted intermediary, and what would you lose without it?
2. When would a permissioned ledger be better than a permissionless one?
3. Pick one hurdle from section 4. What evidence would convince you it had been solved?

Then take the [module quiz](quiz.md).

## Attribution

Based on MIT OpenCourseWare 15.S12 Blockchain and Money, Fall 2018, Prof. Gary Gensler ([course page](https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/)). License: CC BY-NC-SA 4.0. Adapted for self-paced study; the "Modern Update" box is our own addition.
