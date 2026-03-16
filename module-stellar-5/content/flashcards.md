# Soroban Flashcards

## Card 1

**Q:** What is the name of the smart contract platform introduced by Stellar in 2024?

**A:** Soroban

---

## Card 2

**Q:** In which programming language are Soroban smart contracts written?

**A:** Rust

---

## Card 3

**Q:** Soroban contracts are compiled into which bytecode format for execution?

**A:** WebAssembly (WASM)

---

## Card 4

**Q:** How are transaction fees determined in the Soroban environment?

**A:** Fees are predictable and pre-calculated before execution.

---

## Card 5

**Q:** Which design choice makes Soroban contracts inherently immune to reentrancy vulnerabilities?

**A:** The execution model prevents reentrancy by design.

---

## Card 6

**Q:** How does Soroban's programming language compare to Ethereum's primary language?

**A:** Soroban uses Rust, while Ethereum primarily uses Solidity.

---

## Card 7

**Q:** Contrast the gas model of Soroban with that of Ethereum.

**A:** Soroban uses predictable, pre-calculated fees, while Ethereum uses variable, market-based gas.

---

## Card 8

**Q:** Which built-in framework is used for testing Soroban contracts?

**A:** soroban-sdk built-in tests

---

## Card 9

**Q:** What is the primary benefit of 'vibecoding' when developing for Soroban?

**A:** It allows generating complex Rust and Soroban code from plain English descriptions using AI.

---

## Card 10

**Q:** Which unified command-line tool is used to deploy and test Soroban contracts?

**A:** stellar-cli

---

## Card 11

**Q:** Which Rust attribute is necessary because Soroban contracts run in a WASM sandbox without the standard library?

**A:** #![no_std]

---

## Card 12

**Q:** Which macro is used to mark a Rust struct as a deployable Soroban contract?

**A:** #[contract]

---

## Card 13

**Q:** Which macro identifies the implementation block containing the callable functions of a contract?

**A:** #[contractimpl]

---

## Card 14

**Q:** What is the purpose of the 'Env' object in a Soroban contract?

**A:** It provides the execution environment for accessing storage, events, and other ledger data.

---

## Card 15

**Q:** What is 'Symbol' in the context of Soroban data types?

**A:** A specialized string type used for function names and short segments of text.

---

## Card 16

**Q:** Which Soroban type represents a list of Symbols?

**A:** Vec<Symbol>

---

## Card 17

**Q:** Which storage tier is best suited for configuration settings and administrative addresses?

**A:** Instance storage

---

## Card 18

**Q:** What is the primary characteristic of Persistent storage regarding its lifetime?

**A:** It lives independently of the contract but requires explicit renewal via rent fees.

---

## Card 19

**Q:** Which storage tier should be used for session data or short-lived locks that auto-expire?

**A:** Temporary storage

---

## Card 20

**Q:** Which storage method is used for long-term data like user balances?

**A:** Persistent storage

---

## Card 21

**Q:** What is the syntax for setting a value in a contract's instance storage?

**A:** env.storage().instance().set(&key, &value)

---

## Card 22

**Q:** Which function is used to verify that a specific address has authorized the current transaction?

**A:** require_auth()

---

## Card 23

**Q:** What happens to a transaction if a 'require_auth()' check fails?

**A:** The contract execution panics and the transaction fails.

---

## Card 24

**Q:** Which method is used to emit data to the ledger's event stream from a contract?

**A:** env.events().publish()

---

## Card 25

**Q:** Which client interface is used to interact with XLM or other tokens within a contract?

**A:** token::Client

---

## Card 26

**Q:** In an escrow contract, what is the role of the arbiter address?

**A:** To approve the release of funds to the recipient or the refund to the depositor.

---

## Card 27

**Q:** In the voting contract example, how is double-voting prevented?

**A:** By tracking and checking voter addresses in the contract's storage.

---

## Card 28

**Q:** Which JavaScript class establishes a connection to the Soroban RPC endpoint on the testnet?

**A:** SorobanRpc.Server

---

## Card 29

**Q:** What is the purpose of 'simulating' a transaction in the JavaScript SDK before submission?

**A:** To determine the required fees and verify the execution result without committing to the ledger.

---

## Card 30

**Q:** Which JavaScript library provides the necessary tools to call Soroban contracts?

**A:** @stellar/stellar-sdk

---

## Card 31

**Q:** Why is it necessary to use 'checked math' in Soroban smart contracts?

**A:** To prevent common vulnerabilities related to integer overflows and underflows.

---

## Card 32

**Q:** Which bit-size integer type is typically used in Soroban for handling asset amounts?

**A:** i128

---

## Card 33

**Q:** How do Soroban's cross-contract calls differ from Ethereum's regarding re-entrancy?

**A:** Soroban calls complete before the calling contract resumes, making re-entrancy impossible.

---

## Card 34

**Q:** What is the role of the 'wasm32-unknown-unknown' target in the development environment?

**A:** It is the compilation target required to produce WebAssembly binaries from Rust.

---

## Card 35

**Q:** Which Stellar CLI command is used to compile the Rust contract into a WASM file?

**A:** stellar contract build

---

## Card 36

**Q:** Which Stellar CLI command allows a user to run a function on a deployed contract directly from the terminal?

**A:** stellar contract invoke

---

## Card 37

**Q:** In Soroban unit tests, which utility is used to mock addresses for testing authentication?

**A:** soroban_sdk::testutils

---

## Card 38

**Q:** What is the function of 'Env::default()' in a Rust unit test for Soroban?

**A:** It creates a simulated local environment to run and test the contract logic.

---

## Card 39

**Q:** Why is 'Instance storage' tied to the contract instance lifetime?

**A:** To ensure that critical configuration data exists as long as the contract itself is active.

---

## Card 40

**Q:** What is the purpose of the 'status()' function in the simple escrow contract example?

**A:** To return the current state of the escrow, such as Pending, Released, or Refunded.

---

## Card 41

**Q:** Which file in a Soroban project defines the project's metadata and Rust crate dependencies?

**A:** Cargo.toml

---

## Card 42

**Q:** Which Soroban tool is used to manage Rust versions and the WASM compilation target?

**A:** rustup

---

## Card 43

**Q:** How are roles like 'admin' or 'operator' typically set up in a Soroban contract?

**A:** They are defined as addresses and stored in instance storage during contract initialization.

---

## Card 44

**Q:** What is the result of using 'temporary storage' for data that is not frequently renewed?

**A:** The data will be automatically deleted after a specific number of ledgers has passed.

---
