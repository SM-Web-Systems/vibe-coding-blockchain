# Vibecode Blockchain: Module 5 — Soroban Smart Contracts

## Course Context
Module 5 of the "Vibecode Blockchain" course. Students have mastered Stellar payments, tokens, and the DEX. Now they enter Soroban — Stellar's smart contract platform introduced in 2024. Smart contracts enable programmable logic: escrow, voting, DeFi, and more. This module uses vibecoding to write, test, and deploy Rust-based Soroban contracts without requiring deep Rust expertise.

---

## Part 1: What is Soroban?

### Overview
**Soroban** is Stellar's smart contract platform, introduced in 2024. Key facts:
- Contracts are written in **Rust** and compiled to **WebAssembly (WASM)**
- Runs as a sandboxed environment on the Stellar ledger
- Designed for **predictable costs** — fees are calculated before execution
- Built with **security by default** — no reentrancy vulnerabilities by design
- Uses the Stellar SDK for JavaScript/TypeScript to interact with deployed contracts

### How Soroban Differs from Ethereum/Solidity
| Aspect | Soroban | Ethereum/Solidity |
|--------|---------|-----------------|
| Language | Rust | Solidity |
| Compilation | WASM | EVM bytecode |
| Gas | Predictable (pre-calculated) | Variable (market-based) |
| Reentrancy | Impossible by design | Vulnerable if not handled |
| State | Persistent (instance) + temporary | Persistent |
| Test framework | soroban-sdk built-in tests | Hardhat/Foundry |

### The Vibecoding Advantage for Soroban
Rust has a steep learning curve. Soroban adds another layer of SDK-specific patterns. This is where vibecoding with Claude Code is most valuable — you describe the contract behaviour in plain English and Claude generates correct Rust+Soroban code. Your job is to understand what was generated and verify it before deployment.

---

## Part 2: Development Environment Setup

### Tools Needed
1. **Rust** — the programming language
2. **Soroban CLI** — deploy and test contracts
3. **stellar-cli** — the unified Stellar command-line tool (includes Soroban CLI)
4. **Node.js** — for the JavaScript client that calls your contracts

**Vibecoding setup prompt:**
> "Write a step-by-step bash script that installs everything needed to develop Soroban smart contracts on macOS: Rust via rustup, the wasm32-unknown-unknown target, stellar-cli, and verifies all installations. Include the commands to create a new Soroban project."

### Creating a New Project
```bash
stellar contract init hello-soroban
cd hello-soroban
```

This generates a standard Rust project with the Soroban SDK as a dependency and a sample contract.

### Project Structure
```
hello-soroban/
├── Cargo.toml          # Rust dependencies
├── src/
│   └── lib.rs          # Your contract code
└── tests/
    └── integration.rs  # Integration tests
```

---

## Part 3: Your First Contract — Hello World

### The Soroban Hello World Contract
```rust
#![no_std]
use soroban_sdk::{contract, contractimpl, symbol_short, vec, Env, Symbol, Vec};

#[contract]
pub struct HelloContract;

#[contractimpl]
impl HelloContract {
    pub fn hello(env: Env, to: Symbol) -> Vec<Symbol> {
        vec![&env, symbol_short!("Hello"), to]
    }
}
```

### Key Concepts from this Example
- `#![no_std]` — Soroban contracts don't use the standard library (runs in WASM sandbox)
- `#[contract]` — marks the struct as a deployable contract
- `#[contractimpl]` — marks the implementation block containing callable functions
- `Env` — the execution environment (access to storage, events, etc.)
- `Symbol` — Soroban's string type for function names and short text
- `Vec<Symbol>` — Soroban's vector type

**Vibecoding prompt:**
> "Explain this Soroban hello world contract line by line for a total beginner who knows nothing about Rust. Then show me how to build it, deploy it to the Stellar testnet, and call the hello function using stellar-cli."

### Building and Deploying
```bash
# Build the WASM
stellar contract build

# Deploy to testnet
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/hello_soroban.wasm \
  --network testnet \
  --source YOUR_SECRET_KEY

# Call the function
stellar contract invoke \
  --id CONTRACT_ID \
  --network testnet \
  --source YOUR_SECRET_KEY \
  -- hello --to World
```

---

## Part 4: Building Useful Contracts

### Contract 1 — Simple Counter
A counter that anyone can increment, and only the owner can reset.

**Vibecoding prompt:**
> "Write a Soroban smart contract in Rust called Counter that:
> 1. Stores a count value persistently using env.storage().instance()
> 2. Has an increment() function that adds 1 to the count and returns the new value
> 3. Has a get() function that returns the current count
> 4. Has a reset() function that requires an admin address (set at initialisation) to reset to 0
> 5. Emits an event when the counter is incremented
> Include the complete Cargo.toml dependencies and a test that verifies all functions."

### What to Verify
- Storage uses `instance().set()` and `instance().get()` for persistent data
- Auth check uses `admin.require_auth()` for the reset function
- Events use `env.events().publish()`
- Tests use `Env::default()` and `register_contract()`

### Contract 2 — Simple Escrow
An escrow contract that holds XLM until a condition is met.

**Vibecoding prompt:**
> "Write a Soroban escrow contract in Rust that:
> 1. Initialise with: depositor address, recipient address, arbiter address, amount
> 2. deposit() function: depositor sends XLM to the contract
> 3. release() function: arbiter approves, XLM sent to recipient
> 4. refund() function: arbiter approves refund, XLM returned to depositor
> 5. status() function: returns current escrow state (Pending, Released, Refunded)
> Include authentication checks — only the arbiter can release or refund.
> Use token::Client for XLM transfers. Include full tests."

### Contract 3 — Voting Contract
A simple on-chain voting system.

**Vibecoding prompt:**
> "Write a Soroban voting contract that:
> 1. Initialise with: list of candidate names, voting deadline (as ledger sequence number), admin
> 2. vote() function: any address can vote for one candidate (one vote per address enforced)
> 3. get_votes() function: returns vote count for each candidate
> 4. winner() function: returns the leading candidate (only callable after deadline)
> 5. Prevents double voting by tracking voter addresses in storage
> Include complete tests."

---

## Part 5: Storage in Soroban

### Three Storage Types
Soroban has three storage tiers with different costs and lifetimes:

**Instance Storage** (most common)
- Tied to the contract instance lifetime
- Best for: configuration, admin address, small frequently-accessed data
- `env.storage().instance().set(&key, &value)`

**Persistent Storage**
- Lives independently — must be explicitly renewed via rent fees
- Best for: user balances, long-term data
- `env.storage().persistent().set(&key, &value)`

**Temporary Storage**
- Expires automatically after a set number of ledgers
- Best for: session data, short-lived locks
- `env.storage().temporary().set(&key, &value)`

### Storage Pattern — Vibecoded
**Prompt:**
> "Show me a Soroban contract example that correctly uses all three storage types: instance storage for admin configuration, persistent storage for user token balances, and temporary storage for a rate-limiting lock. Explain in comments why each type was chosen."

---

## Part 6: Calling Contracts from JavaScript

After deploying, you interact with contracts using the Stellar JavaScript SDK:

**Vibecoding prompt:**
> "Write a Node.js script that calls a deployed Soroban contract on Stellar testnet. The contract has a function called increment() that takes no arguments and returns a uint32. Show:
> 1. How to create a SorobanRpc.Server connection to testnet
> 2. How to build a contract invocation transaction
> 3. How to simulate the transaction to get the fee
> 4. How to sign and submit
> 5. How to read the return value from the transaction result
> Use @stellar/stellar-sdk."

### Key JavaScript Patterns for Soroban
```javascript
// Connect to Soroban RPC
const server = new SorobanRpc.Server('https://soroban-testnet.stellar.org');

// Build contract call
const contract = new Contract(contractId);
const operation = contract.call('increment');

// Simulate first
const simResult = await server.simulateTransaction(tx);

// Submit
const result = await server.sendTransaction(signedTx);
```

---

## Part 7: Testing Soroban Contracts

### Unit Tests (Built-in)
Soroban's test framework runs in a local simulated environment — no network required:

```rust
#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::Env;

    #[test]
    fn test_increment() {
        let env = Env::default();
        let contract_id = env.register_contract(None, Counter);
        let client = CounterClient::new(&env, &contract_id);

        assert_eq!(client.increment(), 1);
        assert_eq!(client.increment(), 2);
        assert_eq!(client.get(), 2);
    }
}
```

**Run tests:**
```bash
cargo test
```

### Vibecoding Tests
**Prompt:**
> "Write comprehensive Rust unit tests for the escrow contract we built. Test all happy paths (deposit → release, deposit → refund) and all failure cases (non-arbiter trying to release, double deposit, release before deposit). Use soroban_sdk::testutils for mocking addresses."

---

## Part 8: Security Considerations

### Common Soroban Security Patterns

**Authentication — Always Check**
Every function that changes state must verify the caller:
```rust
depositor.require_auth();  // will panic if not signed by depositor
```

**Integer Overflow — Use Checked Math**
Soroban uses Rust's `i128` for amounts. Always use checked arithmetic:
```rust
let new_balance = balance.checked_add(amount).expect("Overflow");
```

**Re-entrancy — Not Possible**
Unlike Solidity, Soroban's execution model prevents re-entrancy by design. Cross-contract calls complete before execution resumes.

**Access Control Pattern**
**Prompt:**
> "Show me the correct pattern for role-based access control in a Soroban contract. I need admin, operator, and user roles. Admins can add operators; operators can call restricted functions; users can call public functions. Include how to set this up at contract initialisation."

---

## Module Summary

| Concept | Key Fact |
|---------|----------|
| Language | Rust compiled to WASM |
| Build tool | `stellar contract build` |
| Deploy | `stellar contract deploy --network testnet` |
| Invoke | `stellar contract invoke -- function_name --arg value` |
| Instance storage | Config/admin data — tied to contract lifetime |
| Persistent storage | User balances — independent lifetime |
| Temporary storage | Short-lived locks — auto-expires |
| Auth | `address.require_auth()` — panics if unsigned |
| Re-entrancy | Impossible by design |
| JS client | `SorobanRpc.Server` + `Contract.call()` |

---

## Glossary for Module 5

| Term | Definition |
|------|-----------|
| Soroban | Stellar's smart contract platform (2024) |
| WASM | WebAssembly — Soroban's compiled bytecode format |
| stellar-cli | Unified CLI for Stellar including Soroban |
| Env | The Soroban execution environment object |
| Symbol | Soroban's string type for short text |
| Instance storage | Storage tied to the contract instance lifetime |
| Persistent storage | Long-lived storage requiring rent renewal |
| Temporary storage | Auto-expiring storage for session data |
| require_auth() | Authentication check — panics if caller didn't sign |
| SorobanRpc.Server | JavaScript connection to Soroban RPC endpoint |
| Contract.call() | JavaScript method to build a contract invocation |
| simulate | Dry-run a transaction to calculate fees before submitting |
| Cargo.toml | Rust project configuration and dependency file |
| #[contract] | Soroban macro marking a struct as a deployable contract |
| #[contractimpl] | Soroban macro marking an impl block as callable |
