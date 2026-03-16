# Module 5: Soroban Smart Contracts

> **Course:** Vibecode Blockchain | **Duration:** 120 minutes | **Level:** Beginner–Intermediate

---

## Welcome

So far everything you've built on Stellar has used the protocol's native operations — payments, assets, offers. Now you're stepping into **programmable logic**: smart contracts.

Stellar's smart contract platform is called **Soroban**, introduced in 2024. Contracts are written in **Rust** and compiled to **WebAssembly (WASM)**. That sounds intimidating — but with Claude Code as your coding partner, you'll write, test, and deploy your first contract today without needing deep Rust expertise.

---

## Part 1: What is Soroban?

| Aspect | Soroban | Ethereum |
|--------|---------|----------|
| Language | Rust | Solidity |
| Bytecode | WebAssembly | EVM |
| Gas | Predictable (pre-calculated) | Variable |
| Re-entrancy risk | Impossible by design | Must handle manually |
| Test framework | Built into SDK | External (Hardhat) |

**Why Rust?** Rust's ownership model prevents entire classes of bugs at compile time — no null pointers, no buffer overflows, no use-after-free. Combined with Soroban's sandboxed execution, contracts are significantly safer by default.

**Why vibecoding helps here:** Rust has a notoriously steep learning curve. Claude Code can generate correct, idiomatic Rust+Soroban code from your plain-English description. Your role is to read it, understand it, and verify it before deploying.

---

## Part 2: Setup

**Prompt Claude Code:**
> *"Write a step-by-step bash setup script for Soroban development on macOS: install Rust via rustup, add wasm32-unknown-unknown target, install stellar-cli, and create a new Soroban project called my-contract. Verify all installations. Show the resulting project structure."*

**Verify in the generated script:**
- Installs from official sources (`rustup.rs`, `stellar-cli` from Stellar docs)
- Adds `wasm32-unknown-unknown` target (required for WASM compilation)
- Creates project with `stellar contract init`

Project structure:
```
my-contract/
├── Cargo.toml       ← Rust dependencies
├── src/
│   └── lib.rs       ← Your contract code
└── Makefile         ← Build shortcuts
```

---

## Part 3: Hello World Contract

**Prompt Claude Code:**
> *"Show me a Soroban hello world contract in Rust. Explain every line for a complete beginner. Then show the stellar-cli commands to build it, deploy it to testnet, and call the hello function."*

The core pattern:
```rust
#![no_std]
use soroban_sdk::{contract, contractimpl, Env, Symbol, Vec, vec, symbol_short};

#[contract]
pub struct HelloContract;

#[contractimpl]
impl HelloContract {
    pub fn hello(env: Env, to: Symbol) -> Vec<Symbol> {
        vec![&env, symbol_short!("Hello"), to]
    }
}
```

Key things to verify Claude explains:
- `#![no_std]` — no standard library (WASM sandbox)
- `#[contract]` — marks this as deployable
- `#[contractimpl]` — marks callable functions
- `Env` — access to storage, events, ledger info

**Deploy & call:**
```bash
stellar contract build
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/my_contract.wasm --network testnet --source-account YOUR_KEY
stellar contract invoke --id CONTRACT_ID --network testnet --source-account YOUR_KEY -- hello --to World
```

---

## Part 4: Three Real Contracts

### Contract 1 — Counter with Events

**Prompt Claude Code:**
> *"Write a Soroban Counter contract that: stores count in instance storage, has increment() returning new value, get() returning current value, and reset() requiring an admin address set at init. Emit an event on each increment. Include full unit tests."*

**Verify:**
- Admin stored in `env.storage().instance()`
- `admin.require_auth()` in reset function
- Events via `env.events().publish()`
- Tests use `Env::default()` and `register_contract()`

### Contract 2 — Escrow

**Prompt Claude Code:**
> *"Write a Soroban escrow contract with: initialise(depositor, recipient, arbiter, amount), deposit() callable by depositor, release() callable only by arbiter → sends to recipient, refund() callable only by arbiter → returns to depositor, status() returns current state. Include all auth checks and full tests."*

**Verify:**
- State enum: `Pending`, `Released`, `Refunded`
- `depositor.require_auth()` in deposit
- `arbiter.require_auth()` in release/refund
- XLM transfers use `token::Client`

### Contract 3 — Voting

**Prompt Claude Code:**
> *"Write a Soroban voting contract: init(candidates, deadline_ledger, admin), vote(candidate) callable by any address once, get_votes() returns all counts, winner() only callable after deadline. Prevent double voting by tracking voter addresses. Include tests."*

**Verify:**
- Deadline checked via `env.ledger().sequence()`
- Voter dedup uses persistent storage keyed by address
- `winner()` panics with helpful message before deadline

---

## Part 5: Storage Deep Dive

Soroban has three storage tiers — choosing the right one affects cost and reliability:

```
┌─────────────────────────────────────────────────────────┐
│  INSTANCE storage                                       │
│  └── Tied to contract lifetime                          │
│  └── Use for: admin, config, small shared state         │
│  └── env.storage().instance().set(&KEY, &value)         │
│                                                         │
│  PERSISTENT storage                                     │
│  └── Lives independently — needs rent renewal           │
│  └── Use for: user balances, long-term records          │
│  └── env.storage().persistent().set(&KEY, &value)       │
│                                                         │
│  TEMPORARY storage                                      │
│  └── Auto-expires after N ledgers                       │
│  └── Use for: rate limiting, short-lived locks          │
│  └── env.storage().temporary().set(&KEY, &value)        │
└─────────────────────────────────────────────────────────┘
```

**Prompt Claude Code:**
> *"Show a Soroban contract that correctly uses all three storage types: instance for admin config, persistent for user balances, temporary for a rate-limiting lock. Explain in comments why each type was chosen."*

---

## Part 6: Calling Contracts from JavaScript

After deploying, you call contracts from your Node.js app:

**Prompt Claude Code:**
> *"Write a Node.js script that calls a deployed Soroban contract on testnet. The contract has increment() returning uint32. Show: SorobanRpc.Server connection, building the call transaction, simulating for fee, signing, submitting, reading the return value. Use @stellar/stellar-sdk."*

Key pattern:
```javascript
const server = new SorobanRpc.Server('https://soroban-testnet.stellar.org');
const contract = new Contract(contractId);
const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
  .addOperation(contract.call('increment'))
  .setTimeout(30)
  .build();

const simResult = await server.simulateTransaction(tx);
// Always simulate first — gets the exact fee
const preparedTx = SorobanRpc.assembleTransaction(tx, simResult).build();
preparedTx.sign(keypair);
const result = await server.sendTransaction(preparedTx);
```

**Critical rule:** Always `simulateTransaction()` before submitting. This calculates exact fees and validates the call will succeed.

---

## Part 7: Testing

```bash
cargo test        # run all unit tests
cargo test -- --nocapture   # show println! output
```

**Prompt Claude Code:**
> *"Write comprehensive tests for the escrow contract: all happy paths (deposit→release, deposit→refund) and all failure cases (wrong caller, double deposit, release before deposit). Use soroban_sdk::testutils for mocking addresses and signatures."*

---

## Part 8: Security Checklist

Before deploying any Soroban contract to mainnet:

| Check | Pattern |
|-------|---------|
| Every state-changing function authenticated? | `caller.require_auth()` |
| Integer arithmetic safe? | Use `.checked_add()` / `.checked_sub()` |
| Storage type correct? | Instance vs Persistent vs Temporary |
| Contract tested? | `cargo test` passes |
| Functions called with correct argument types? | Verify JS client matches Rust signature |
| Admin set immutably at init? | One-time init, stored in instance storage |

Re-entrancy is **impossible** in Soroban by design — cross-contract calls complete before execution resumes. One less thing to worry about vs Solidity.

---

## Module Summary

| Topic | Command / Pattern |
|-------|-----------------|
| Build | `stellar contract build` |
| Deploy | `stellar contract deploy --network testnet` |
| Call | `stellar contract invoke -- function --arg val` |
| Auth | `address.require_auth()` |
| Instance storage | Config, admin — contract lifetime |
| Persistent storage | User data — rent-based |
| Temporary storage | Locks — auto-expiring |
| JS simulate | `server.simulateTransaction(tx)` — always first |
| Tests | `cargo test` |

---

## What's Next

**Module 6** builds a complete full-stack dApp — a frontend that connects a wallet, calls Soroban contracts, displays real-time data, and handles transactions end-to-end. All vibecoded.
