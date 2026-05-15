# ERC-20 & ERC-721 Starter Kit

A production-ready Hardhat project with an ERC-20 token (AranToken) and an ERC-721 NFT (AranNFT), built on OpenZeppelin v5. Includes deploy scripts, tests, Sepolia config, and a simple frontend mint page.

## Features

- **AranToken (ERC-20)** -- Configurable name, symbol, and initial supply. Owner-only mint and burn.
- **AranNFT (ERC-721)** -- Owner-controlled minting with per-token metadata URIs (IPFS-ready).
- **Sepolia deployment** -- One-command deploy with automatic Etherscan verification.
- **Frontend** -- Minimal wallet-connect + mint page using ethers.js CDN.
- **Full test suite** -- Covers access control, minting, burning, and interface checks.

## Tech Stack

- Solidity 0.8.20
- Hardhat + @nomicfoundation/hardhat-toolbox
- OpenZeppelin Contracts v5
- ethers.js v6 (frontend CDN)

## Quick Start

```bash
git clone https://github.com/boujeepants24/erc20-nft-starter.git
cd erc20-nft-starter
npm install
cp .env.example .env   # fill in your keys
```

## Compile & Test

```bash
npx hardhat compile
npx hardhat test
```

## Deploy to Sepolia

1. Add your Sepolia RPC URL, private key, and Etherscan API key to `.env`.
2. Run:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Contracts will be deployed and verified on Etherscan automatically.

## Deploy Locally

```bash
npx hardhat node                              # terminal 1
npx hardhat run scripts/deploy.js --network localhost  # terminal 2
```

## Contract Details

### AranToken

| Function | Access | Description |
|----------|--------|-------------|
| `constructor(name, symbol, initialSupply)` | -- | Mints initial supply to deployer |
| `mint(to, amount)` | Owner | Mint new tokens |
| `burn(amount)` | Owner | Burn tokens from owner balance |

### AranNFT

| Function | Access | Description |
|----------|--------|-------------|
| `safeMint(to, uri)` | Owner | Mint NFT with metadata URI, returns tokenId |
| `totalMinted()` | Public | Returns count of tokens minted |
| `tokenURI(tokenId)` | Public | Returns metadata URI for a token |

## Frontend

Open `frontend/index.html` in a browser. Enter your deployed NFT contract address and a metadata URI, then connect MetaMask to mint.

## Project Structure

```
contracts/
  AranToken.sol    -- ERC-20 token
  AranNFT.sol      -- ERC-721 NFT
scripts/
  deploy.js        -- Deploy both contracts
test/
  Token.test.js    -- ERC-20 tests
  NFT.test.js      -- ERC-721 tests
frontend/
  index.html       -- Mint page
```

## License

MIT
