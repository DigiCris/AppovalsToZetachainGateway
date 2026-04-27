# ZetaChain Approval Checker

This script checks whether a wallet has active ERC20 token approvals to
ZetaChain gateway contracts across multiple networks.

It was created as a practical tool to help users assess potential
exposure following recent gateway-related incidents.

------------------------------------------------------------------------

## Context

This tool is intended to complement public disclosures and alerts such
as:

https://x.com/i/status/2048832257578717192

The goal is to provide a simple way for users to verify whether their
wallet may still have active approvals that could pose a risk.

------------------------------------------------------------------------

## What it does

-   Scans multiple EVM networks:
    -   Ethereum
    -   Base
    -   Arbitrum
    -   Polygon
    -   BSC
    -   Avalanche
    -   ZetaChain
-   For each network:
    -   Iterates over relevant tokens
    -   Calls `allowance(owner, spender)`
    -   Checks approvals against ZetaChain gateway / custody contracts
-   Outputs:
    -   Any allowance \> 0
    -   Token, network, spender, and amount

------------------------------------------------------------------------

## Why this matters

If a wallet has active approvals to a compromised or vulnerable
contract, funds **may be at risk**.

This script helps you quickly identify those approvals.

------------------------------------------------------------------------

## Installation

``` bash
npm init -y
npm pkg set type=module
npm install ethers dotenv
```

------------------------------------------------------------------------

## Setup

Create a `.env` file based on `.env.example`:

``` env
ETH_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY
BASE_RPC_URL=https://base-mainnet.g.alchemy.com/v2/YOUR_API_KEY
ARB_RPC_URL=https://arb-mainnet.g.alchemy.com/v2/YOUR_API_KEY
POL_RPC_URL=https://polygon-mainnet.g.alchemy.com/v2/YOUR_API_KEY
BSC_RPC_URL=https://bnb-mainnet.g.alchemy.com/v2/YOUR_API_KEY
AVAX_RPC_URL=https://api.avax.network/ext/bc/C/rpc
ZETA_RPC_URL=https://zetachain-evm.blockpi.network/v1/rpc/public
```

------------------------------------------------------------------------

## Usage

### Check all networks

``` bash
node check-approvals.js <wallet_address>
```

Example:

``` bash
node check-approvals.js 0xfb6e1882038220c45c8935a4745d27f4fdc2af1a
```

------------------------------------------------------------------------

### Check a specific network

``` bash
node check-approvals.js <network> <wallet_address>
```

Example:

``` bash
node check-approvals.js ethereum 0x5347D1fD7CC33B9a9A854e39DDC4F5C7b1bF76AA
```

------------------------------------------------------------------------

## Output example

    === ETHEREUM ===
    FOUND > 0 | USDC
      spender: 0x48B9...
      allowance: 99.0

    === SUMMARY ===
    ethereum | USDC | 99.0

------------------------------------------------------------------------

## Notes

-   Only checks current allowances (`allowance()`), not historical
    approvals
-   Does not detect:
    -   revoked approvals
    -   previously exploited approvals
    -   proxy-based approvals
-   Some tokens may not strictly follow ERC20 → handled with low-level
    calls

------------------------------------------------------------------------

## Disclaimer

This tool is for informational purposes only.

Finding an approval does **not automatically mean funds are at risk**,
but it may indicate potential exposure.

Always verify before taking action.

------------------------------------------------------------------------

## License

MIT
