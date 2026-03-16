# Soroban Quiz

## Question 1
Which programming language is primarily used to write Soroban smart contracts?

- [ ] Solidity
- [x] Rust
- [ ] JavaScript
- [ ] Go

**Hint:** Think about a systems programming language known for memory safety and compiling to WebAssembly.

## Question 2
How does Soroban's execution model address re-entrancy vulnerabilities compared to Ethereum?

- [ ] It uses a special 're-entrancy' guard macro on every function.
- [ ] It allows re-entrancy but requires developers to use checked math.
- [x] It is impossible by design because cross-contract calls must complete before execution resumes.
- [ ] It uses a market-based gas system to price re-entrancy out of reach.

**Hint:** Consider how the sequence of execution for cross-contract calls differs from other platforms.

## Question 3
Which storage type is most appropriate for a contract's administrative configuration settings?

- [ ] Temporary Storage
- [ ] Persistent Storage
- [x] Instance Storage
- [ ] Ledger Storage

**Hint:** Look for the storage tier that is specifically tied to the lifetime of the contract instance itself.

## Question 4
What is the purpose of the `#!\text{[no_std]}` attribute in a Soroban Rust contract?

- [ ] It allows the contract to access the full Rust standard library.
- [x] It indicates that the contract runs in a sandboxed WebAssembly environment without the standard library.
- [ ] It is used to import the Soroban SDK into the project.
- [ ] It enables the use of floating-point numbers in the contract.

**Hint:** Consider the limitations of running code in a highly restricted, sandboxed virtual machine.

## Question 5
In a Soroban contract, which method is used to verify that a specific address has signed the transaction?

- [ ] address.verify()
- [x] address.require_auth()
- [ ] env.check_signature(address)
- [ ] address.authenticate()

**Hint:** Think of a method name that implies a requirement for authorization.

## Question 6
Why should developers use checked arithmetic (e.g., `checked_add`) when dealing with token amounts in Soroban?

- [ ] To ensure the code compiles to WebAssembly faster.
- [ ] To prevent transaction fees from becoming too high.
- [x] To prevent integer overflow and underflow vulnerabilities.
- [ ] Because the Soroban environment does not support standard addition.

**Hint:** Think about what happens to a computer's memory when a number becomes larger than its designated variable size.

## Question 7
What is the role of the 'arbiter' in the Simple Escrow contract described in the source material?

- [ ] To deposit the initial XLM into the contract.
- [ ] To automatically release funds once a deadline has passed.
- [x] To act as a neutral third party who approves the release or refund of funds.
- [ ] To pay the transaction fees for all other parties.

**Hint:** Consider the common role of a mediator in a legal or financial dispute.

## Question 8
When interacting with a Soroban contract using the JavaScript SDK, what is the purpose of the 'simulate' step?

- [ ] To run a local test to see if the contract logic is correct.
- [x] To calculate the expected resource usage and fees before submitting the transaction.
- [ ] To deploy the contract to a local temporary ledger.
- [ ] To generate the private keys needed to sign the transaction.

**Hint:** Think about why you would want to 'dry-run' a transaction before paying for it on a live network.

## Question 9
Which Soroban type is used for short text strings, such as function names or small identifiers?

- [ ] String
- [x] Symbol
- [ ] Text
- [ ] Vec<u8>

**Hint:** This type shares its name with a common programming concept for unique identifiers.

## Question 10
Which CLI tool is used to both build and deploy Soroban contracts in the modern Stellar ecosystem?

- [ ] rustc
- [ ] soroban-deploy
- [x] stellar-cli
- [ ] npm

**Hint:** Look for the unified command-line tool named after the network itself.
