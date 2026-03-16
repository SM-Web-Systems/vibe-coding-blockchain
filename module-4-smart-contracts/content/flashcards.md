# Smart Contract Flashcards

## Card 1

**Q:** What is the core function of a smart contract on a blockchain?

**A:** It automatically executes code logic when triggered by transactions.

---

## Card 2

**Q:** Why are smart contracts considered 'immutable' once deployed?

**A:** The code is stored on the blockchain and cannot be changed by any party.

---

## Card 3

**Q:** What machine is often used as an analogy to describe how smart contracts enforce rules without intermediaries?

**A:** A vending machine.

---

## Card 4

**Q:** How does Ethereum differ from Bitcoin in terms of its scripting capability?

**A:** Ethereum is Turing-complete, allowing it to run arbitrary and complex programs.

---

## Card 5

**Q:** What is the name of the decentralized virtual machine that executes smart contracts on every Ethereum node?

**A:** The Ethereum Virtual Machine (EVM).

---

## Card 6

**Q:** What unit is used to measure the computational work required to execute operations on the Ethereum network?

**A:** Gas.

---

## Card 7

**Q:** What is the mathematical relationship between $1$ gwei and $1$ ETH?

**A:** $1$ gwei $= 10^{-9}$ ETH.

---

## Card 8

**Q:** Under EIP-1559, what happens to the 'base fee' of an Ethereum transaction?

**A:** It is burned (permanently destroyed).

---

## Card 9

**Q:** In the context of gas fees, what is the 'priority fee'?

**A:** An optional tip paid to validators to incentivize faster transaction inclusion.

---

## Card 10

**Q:** Which programming language is the primary choice for writing Ethereum smart contracts?

**A:** Solidity.

---

## Card 11

**Q:** What file extension is used for Solidity source files?

**A:** .sol

---

## Card 12

**Q:** What is the purpose of the 'pragma' line at the top of a Solidity file?

**A:** It specifies the compiler version the source code is intended for.

---

## Card 13

**Q:** Why is it dangerous to use `tx.origin` for authentication in Solidity?

**A:** A malicious contract can trick an authorized user into calling it, bypassing security checks.

---

## Card 14

**Q:** Which global variable should be used instead of `tx.origin` to identify the direct caller of a function?

**A:** msg.sender

---

## Card 15

**Q:** What is a 'reentrancy attack'?

**A:** An attack where an external contract calls back into the original contract before the initial execution is finished.

---

## Card 16

**Q:** How does the 'Checks-Effects-Interactions' pattern help prevent reentrancy?

**A:** It ensures that internal state changes occur before any external calls are made.

---

## Card 17

**Q:** Since Solidity $0.8.0$, what is the default behavior for integer overflows and underflows?

**A:** The transaction automatically reverts.

---

## Card 18

**Q:** What visibility modifier makes a function only callable from within the current contract or its children?

**A:** internal

---

## Card 19

**Q:** Which visibility modifier is the most restrictive, allowing access only within the contract where it is defined?

**A:** private

---

## Card 20

**Q:** Why should `block.timestamp` be avoided as a source of randomness?

**A:** Validators can manipulate the timestamp within a small window to their advantage.

---

## Card 21

**Q:** What is 'Oracle Manipulation' in the context of DeFi security?

**A:** An attack where a hacker skews external data feeds to exploit contract logic, often using flash loans.

---

## Card 22

**Q:** What allows a user to borrow massive amounts of assets without collateral, provided they are repaid in the same block?

**A:** A flash loan.

---

## Card 23

**Q:** Which tool is a popular static analyzer used to detect over $40$ types of smart contract vulnerabilities?

**A:** Slither.

---

## Card 24

**Q:** What does the `delegatecall` instruction do differently than a standard `call`?

**A:** It executes code from another contract while preserving the caller's storage and context.

---

## Card 25

**Q:** What is the main risk associated with using `delegatecall` with an untrusted address?

**A:** The external contract could overwrite critical state variables, such as the contract owner.

---

## Card 26

**Q:** In Remix IDE, what does a blue function button represent?

**A:** A read-only function that does not consume gas when called externally.

---

## Card 27

**Q:** In Remix IDE, what does an orange function button represent?

**A:** A function that changes the state of the blockchain and requires a gas fee.

---

## Card 28

**Q:** What is the purpose of NatSpec in Solidity?

**A:** To provide rich, machine-readable documentation for functions and contracts.

---

## Card 29

**Q:** Which NatSpec tag is used to describe a function's parameters to developers?

**A:** @param

---

## Card 30

**Q:** What is the difference between value types and reference types in Solidity?

**A:** Value types hold data directly, while reference types store the location of the data.

---

## Card 31

**Q:** What is the default value for an uninitialized `uint` variable in Solidity?

**A:** $0$

---

## Card 32

**Q:** What data type would you use in Solidity to store a $160$-bit Ethereum wallet identifier?

**A:** address

---

## Card 33

**Q:** What is a 'Struct' in Solidity?

**A:** A custom-defined type used to group multiple variables under a single name.

---

## Card 34

**Q:** Which token standard is used for fungible tokens where every unit is identical?

**A:** ERC-20

---

## Card 35

**Q:** Which token standard is used for unique, non-fungible assets like digital art?

**A:** ERC-721

---

## Card 36

**Q:** What is the primary benefit of the ERC-1155 multi-token standard?

**A:** It allows a single contract to manage both fungible and non-fungible tokens efficiently.

---

## Card 37

**Q:** What is the defining characteristic of a Decentralized Autonomous Organization (DAO)?

**A:** It is governed by token holders rather than a central board or executive.

---

## Card 38

**Q:** What is a 'Layer 2' scaling solution?

**A:** A framework that processes transactions off the main chain to increase speed and lower fees while maintaining security.

---

## Card 39

**Q:** How does an 'Optimistic Rollup' handle transaction validation?

**A:** It assumes transactions are valid by default and only uses computation if they are challenged.

---

## Card 40

**Q:** What technology does a 'ZK-Rollup' use to prove transaction validity without executing them on the main chain?

**A:** Cryptographic zero-knowledge proofs.

---

## Card 41

**Q:** Which development tool is a JavaScript-based environment for compiling, testing, and deploying contracts locally?

**A:** Hardhat.

---

## Card 42

**Q:** What is the purpose of the `payable` modifier in a Solidity function?

**A:** It allows the function to receive Ether as part of a transaction.

---

## Card 43

**Q:** Which special function in Solidity is triggered when a contract receives Ether with no data?

**A:** receive()

---

## Card 44

**Q:** What is the `fallback()` function used for in a smart contract?

**A:** It is executed when a call to the contract does not match any existing function signatures.

---

## Card 45

**Q:** How can developers test smart contracts without spending real Ether?

**A:** By deploying them to testnets like Sepolia or Goerli using test Ether from faucets.

---

## Card 46

**Q:** What is the role of a 'Modifier' in Solidity?

**A:** To change the behavior of functions, often used for access control checks like `onlyOwner`.

---

## Card 47

**Q:** Why is input validation (e.g., using `require`) critical for smart contract security?

**A:** It prevents attackers from injecting malicious or junk data that could break contract logic.

---

## Card 48

**Q:** What does a 'Static Analyzer' tool do during the development process?

**A:** It scans source code for common patterns associated with known vulnerabilities without executing the code.

---

## Card 49

**Q:** In Solidity, what is a 'Mapping'?

**A:** A key-value data structure used to associate one data type with another, like addresses to balances.

---

## Card 50

**Q:** What is 'Formal Verification' in the context of smart contract security?

**A:** The process of using mathematical proofs to ensure code behaves exactly according to its specifications.

---

## Card 51

**Q:** What is the significance of the `_` (underscore) symbol inside a Solidity modifier?

**A:** It indicates where the original function code should be inserted and executed.

---

## Card 52

**Q:** Why is it important to handle the return values of low-level calls like `send()` or `call()`?

**A:** They return a boolean indicating success or failure rather than reverting automatically.

---

## Card 53

**Q:** What is a 'Time-Weighted Average Price' (TWAP) used to prevent?

**A:** It helps prevent oracle manipulation by averaging prices over time instead of using a single spot price.

---

## Card 54

**Q:** Which tool provides property-based fuzzing to test smart contracts with random inputs?

**A:** Echidna.

---

## Card 55

**Q:** What is an 'Emergency Stop' (or Circuit Breaker) pattern?

**A:** A security feature that allows an authorized party to pause contract functions during an active exploit.

---

## Card 56

**Q:** In the context of the EVM, what is 'Bytecode'?

**A:** The low-level, machine-readable representation of a smart contract produced by the compiler.

---

## Card 57

**Q:** What is the primary purpose of using an 'Events' log in Solidity?

**A:** To inform external applications (like frontends) about state changes within the contract.

---

## Card 58

**Q:** How does the 'Pull over Push' pattern enhance security during Ether transfers?

**A:** It requires the user to manually withdraw funds, preventing reentrancy and gas-limit failures during automatic sends.

---

## Card 59

**Q:** What is 'Proto-danksharding' (EIP-4844) designed to improve?

**A:** It reduces the fees for Layer 2 scaling solutions by increasing data availability.

---

## Card 60

**Q:** What is the 'Self-Sovereign Identity' (SSI) concept in Web3?

**A:** A system where users own and control their own identity credentials without relying on central authorities.

---

## Card 61

**Q:** What does the `indexed` keyword do when used in a Solidity event?

**A:** It allows the event parameters to be searchable by external indexers and frontends.

---

## Card 62

**Q:** Why is it better to import specific symbols from a file rather than the entire file in Solidity?

**A:** It prevents namespace pollution and makes naming collisions easier to manage.

---

## Card 63

**Q:** What is an 'ABI' (Application Binary Interface)?

**A:** A JSON-formatted list of a contract's functions and parameters used to interact with it from a frontend.

---

## Card 64

**Q:** What is a 'State Variable' in a Solidity contract?

**A:** A variable whose value is permanently stored in the contract's storage on the blockchain.

---

## Card 65

**Q:** Which Solidity keyword is used to create a custom type with a finite set of constant values?

**A:** enum

---

## Card 66

**Q:** What is the purpose of using 'Libraries' in Solidity development?

**A:** To create reusable code that can be called by multiple contracts without redeploying the logic.

---

## Card 67

**Q:** In Remix IDE, what is the 'Environment' setting used for?

**A:** To choose between a local virtual blockchain, an injected provider like MetaMask, or a specific network.

---

## Card 68

**Q:** What is a 'Testnet Faucet'?

**A:** A web service that provides free, valueless cryptocurrency for developers to use on test networks.

---

## Card 69

**Q:** What does 'Turing-complete' mean for a programming platform?

**A:** It means the platform can solve any computational problem, given enough time and resources.

---

## Card 70

**Q:** What is the purpose of the `view` modifier in a Solidity function?

**A:** It indicates that the function reads from the blockchain state but does not modify it.

---
