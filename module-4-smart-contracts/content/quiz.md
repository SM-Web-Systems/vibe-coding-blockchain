# Blockchain Quiz

## Question 1
A smart contract is frequently compared to which of the following real-world objects due to its automated, self-enforcing nature?

- [ ] A legal courtroom
- [ ] A physical library
- [x] A vending machine
- [ ] A traditional bank vault

**Hint:** Consider a device that dispenses items automatically once certain conditions, like inserting money, are met.

## Question 2
In the context of the Ethereum Virtual Machine (EVM), what is the primary purpose of 'Gas'?

- [x] To prevent infinite loops and network spam
- [ ] To encrypt the bytecode of deployed contracts
- [ ] To act as a stablecoin for price predictability
- [ ] To provide anonymity for transaction senders

**Hint:** Think about how a system limits the resources any single program can consume on a shared global computer.

## Question 3
Why is using $tx.origin$ for authentication considered a major security vulnerability in Solidity?

- [ ] It is more expensive in terms of gas than $msg.sender$
- [ ] It only works for transactions involving Ether transfers
- [x] It identifies the original transaction initiator rather than the immediate caller
- [ ] It can be manipulated by miners to change the sender's address

**Hint:** Recall the difference between the person who started the whole process and the contract currently calling your function.

## Question 4
Which programming pattern is specifically designed to mitigate the risk of reentrancy attacks?

- [ ] The String Equality Comparison pattern
- [x] The Checks-Effects-Interactions pattern
- [ ] The Proxy Delegate pattern
- [ ] The Eternal Storage pattern

**Hint:** Focus on the specific order in which a function validates data, updates state, and interacts with external addresses.

## Question 5
Starting with Solidity version $0.8.0$, how are integer overflows and underflows handled by default?

- [ ] The compiler throws a warning but allows execution
- [x] The transaction automatically reverts
- [ ] The SafeMath library must be manually imported
- [ ] The numbers wrap around silently

**Hint:** Think about what happens to a transaction today if a $uint8$ variable at $255$ is incremented by $1$.

## Question 6
Which visibility modifier ensures that a function can be called by external users but NOT by other functions within the same contract?

- [x] external
- [ ] internal
- [ ] public
- [ ] private

**Hint:** Consider the modifier that is often more gas-efficient for receiving data from outside the blockchain.

## Question 7
What distinguishes the $delegatecall$ instruction from a standard $call$ in Solidity?

- [ ] It automatically reverts if the target contract has no code
- [ ] It creates a new contract instance on every execution
- [ ] It can only be used to send Ether to another contract
- [x] It executes the code in the context of the calling contract

**Hint:** Think about which instruction allows one contract to 'borrow' the logic of another while keeping its own variables and state.

## Question 8
In the Remix IDE, what is indicated by a function button appearing in orange?

- [ ] The function is private and cannot be tested
- [ ] The function is currently experiencing an error
- [ ] The function is read-only and uses no gas
- [x] The function changes the state and requires a gas fee

**Hint:** Recall the difference between simply looking at data and actually writing new data to the blockchain.

## Question 9
What is the primary characteristic of the ERC-721 token standard?

- [ ] Each token is identical and interchangeable
- [x] Each token is unique and non-fungible
- [ ] It allows a single contract to manage multiple types of tokens
- [ ] It is used exclusively for decentralized autonomous organizations

**Hint:** Consider the standard that would be most appropriate for representing a one-of-a-kind piece of digital art.

## Question 10
Which decentralized application (dApp) component is governed by token holders who vote on proposals using smart contracts?

- [ ] Decentralized Oracle Networks
- [x] Decentralized Autonomous Organizations (DAOs)
- [ ] Automated Market Makers
- [ ] Layer 2 Scaling Solutions

**Hint:** Think of an organization where the rules and treasury are managed entirely by code rather than a CEO.

## Question 11
How does an 'Optimistic Rollup' achieve scalability on the Ethereum network?

- [ ] By using zero-knowledge proofs to verify every transaction instantly
- [ ] By moving all data storage to centralized off-chain servers
- [x] By assuming transactions are valid and only verifying them if challenged
- [ ] By increasing the block size of the Ethereum mainnet

**Hint:** Consider the meaning of the word 'optimistic' in a context where you don't check for errors unless someone points them out.

## Question 12
In Solidity, what is the purpose of a 'Function Modifier'?

- [ ] To change the mathematical output of a function
- [ ] To convert human-readable code into EVM bytecode
- [x] To execute reusable code before or after the main function logic
- [ ] To reduce the gas cost of a transaction

**Hint:** Think of a way to easily check if a user is authorized before letting them run a sensitive function.
