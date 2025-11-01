# Chainlink Solana Price Oracle DApp

<div align="center">

![Chainlink Logo](https://docs.chain.link/chainlink-logo.png)

A modern, full-stack decentralized application that integrates Chainlink Price Feeds with Solana blockchain to fetch and display real-time SOL/USD price data.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?logo=solana)](https://solana.com)
[![Anchor](https://img.shields.io/badge/Anchor-v0.30-blueviolet)](https://www.anchor-lang.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)](https://www.typescriptlang.org/)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Smart Contract](#smart-contract)
- [Frontend Application](#frontend-application)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This project demonstrates how to integrate **Chainlink Data Feeds** with **Solana blockchain** to create a decentralized price oracle application. It fetches real-time SOL/USD price data from Chainlink's decentralized oracle network and displays it through a beautiful, responsive web interface.

### What it Does

1. **Smart Contract**: Fetches the latest SOL/USD price from Chainlink oracle on Solana Devnet
2. **Stores On-Chain**: Saves price data with timestamp in a Solana account
3. **Web Interface**: Displays live price data with beautiful UI and wallet integration

---

## Features

### Smart Contract Features
- Fetch real-time SOL/USD price from Chainlink oracle
- Store price data with timestamps on-chain
- Modern Anchor framework implementation
- Comprehensive error handling
- Full documentation

### Frontend Features
- Wallet connection with Solana Wallet Adapter
- Real-time price display with auto-refresh
- Beautiful, responsive UI with Tailwind CSS
- Smooth animations with Framer Motion
- TypeScript for type safety
- Mobile-friendly design

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                           │
│        (React + TypeScript + Tailwind CSS + Vite)               │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ (Wallet Adapter)
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                   SOLANA WALLET                                  │
│               (Phantom, Solflare, etc.)                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ (Sign Transaction)
                         │
┌────────────────────────▼────────────────────────────────────────┐
│              SOLANA BLOCKCHAIN (Devnet)                          │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │        Chainlink Solana DApp Program                    │   │
│  │                                                          │   │
│  │  • execute(): Fetch price                               │   │
│  │  • get_price(): Retrieve stored price                   │   │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                        │
│                         │ (Call latest_round_data)               │
│                         │                                        │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │         Chainlink Oracle Program                        │   │
│  │      (HEvSKofvBgfaexv23kMabbYqxasxU3mQ4ibBMEmJWHny)     │   │
│  └──────────────────────┬──────────────────────────────────┘   │
│                         │                                        │
│                         │                                        │
│  ┌──────────────────────▼──────────────────────────────────┐   │
│  │         SOL/USD Price Feed                               │   │
│  │   (FmAmfoyPXiA8Vhhe6MZTr3U6rZfEZ1ctEHay1ysqCqcf)        │   │
│  │                                                          │   │
│  │  Latest Price: $XXX.XX                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Clicks "Fetch Price"
    │
    ▼
Frontend sends transaction
    │
    ▼
Wallet signs transaction
    │
    ▼
execute() instruction called
    │
    ▼
Program calls Chainlink Oracle
    │
    ▼
Oracle returns price data
    │
    ▼
Price stored in ResultAccount
    │
    ▼
Frontend displays price to user
```

---

## Tech Stack

### Smart Contract
- **Rust** - Smart contract programming language
- **Anchor v0.30** - Solana development framework
- **Chainlink Solana** - Oracle integration library

### Frontend
- **React 18** - UI library
- **TypeScript 5.6** - Type-safe JavaScript
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Solana Wallet Adapter** - Wallet connection library
- **@coral-xyz/anchor** - Anchor client library
- **Framer Motion** - Animation library
- **Heroicons** - Beautiful icons

### Testing
- **Mocha** - Test framework
- **Chai** - Assertion library
- **ts-mocha** - TypeScript support for Mocha

---

## Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js** >= 20.19.0 ([Download](https://nodejs.org/))
- **npm** >= 10.0.0
- **Rust** >= 1.70 ([Install](https://rustup.rs/))
- **Solana CLI** >= 1.18 ([Install Guide](https://docs.solana.com/cli/install-solana-cli-tools))
- **Anchor CLI** >= 0.30 ([Install Guide](https://www.anchor-lang.com/docs/installation))

### Recommended
- **Phantom Wallet** browser extension ([Install](https://phantom.app/))
- **Solflare Wallet** browser extension ([Install](https://solflare.com/))
- **Git** for version control

### Verify Installation

```bash
# Check Node version
node --version  # Should be >= v20.19.0

# Check Rust
rustc --version

# Check Solana CLI
solana --version

# Check Anchor CLI
anchor --version  # Should be >= 0.30.0
```

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/chainlink-solana-dapp.git
cd chainlink-solana-dapp
```

### 2. Install Dependencies

#### Root Dependencies (Anchor/Solana)
```bash
npm install
```

#### Frontend Dependencies
```bash
cd app
npm install
```

### 3. Configure Solana CLI

```bash
# Set to devnet
solana config set --url devnet

# Create a new wallet (if you don't have one)
solana-keygen new -o id.json

# Get your wallet address
solana-keygen pubkey id.json

# Request SOL airdrop (run multiple times if needed)
solana airdrop 2 $(solana-keygen pubkey ./id.json) --url devnet
solana airdrop 2 $(solana-keygen pubkey ./id.json) --url devnet

# Check balance
solana balance
```

### 4. Build the Smart Contract

```bash
anchor build
```

### 5. Get Your Program ID

```bash
solana address -k ./target/deploy/chainlink_solana_dapp-keypair.json
```

### 6. Update Program ID

Copy the program ID from step 5 and update it in:

**`programs/chainlink_solana_dapp/src/lib.rs`** (line 5):
```rust
declare_id!("YOUR_PROGRAM_ID_HERE");
```

**`Anchor.toml`** (line 4):
```toml
chainlink_solana_dapp = "YOUR_PROGRAM_ID_HERE"
```

### 7. Rebuild After ID Update

```bash
anchor build
```

### 8. Deploy (Optional)

```bash
anchor deploy
```

---

## Project Structure

```
chainlink-solana-dapp/
├── app/                          # Frontend React application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── WalletConnect.tsx
│   │   │   ├── PriceDisplay.tsx
│   │   │   └── Header.tsx
│   │   ├── hooks/               # Custom React hooks
│   │   │   └── useChainlinkPrice.ts
│   │   ├── utils/               # Utility functions
│   │   │   └── programConfig.ts
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # App entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.ts
├── programs/                     # Solana programs
│   └── chainlink_solana_dapp/
│       └── src/
│           └── lib.rs           # Main program code
├── tests/                        # Integration tests
│   └── chainlink_solana_dapp.ts
├── migrations/
│   └── deploy.ts
├── Anchor.toml                   # Anchor configuration
├── Cargo.toml                    # Rust dependencies
├── package.json                  # Node dependencies
└── README.md                     # This file
```

---

## Smart Contract

### Program Overview

The smart contract is written in Rust using the Anchor framework and provides two main instructions:

#### `execute()`
Fetches the latest SOL/USD price from Chainlink oracle and stores it on-chain.

**Accounts Required:**
- `result_account` - Account to store price data (created by instruction)
- `user` - Wallet paying for account creation
- `system_program` - Solana system program
- `chainlink_program` - Chainlink oracle program
- `chainlink_feed` - SOL/USD price feed account

#### `get_price()`
Retrieves stored price data from a ResultAccount.

### Data Structure

```rust
pub struct ResultAccount {
    pub value: i128,      // Price value (with decimals)
    pub timestamp: i64,   // Unix timestamp
    pub decimals: u8,     // Decimal places
}
```

### Chainlink Addresses (Devnet)

- **Chainlink Program**: `HEvSKofvBgfaexv23kMabbYqxasxU3mQ4ibBMEmJWHny`
- **SOL/USD Feed**: `FmAmfoyPXiA8Vhhe6MZTr3U6rZfEZ1ctEHay1ysqCqcf`
- **Decimals**: 8

---

## Frontend Application

### Running the Frontend

```bash
cd app
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
cd app
npm run build
```

### Frontend Features

1. **Wallet Connection**
   - Support for multiple Solana wallets
   - Auto-reconnect on page reload
   - Network detection

2. **Price Fetching**
   - Click button to fetch latest price
   - Real-time transaction status
   - Error handling with user-friendly messages

3. **Price Display**
   - Large, readable price display
   - Timestamp of last update
   - Historical price chart (optional)

4. **Responsive Design**
   - Mobile-first approach
   - Works on all screen sizes
   - Touch-friendly interface

---

## Testing

### Run Tests

```bash
# Run all tests
anchor test

# Run tests with logs
anchor test -- --nocapture

# Run specific test
anchor test -- --test chainlink_solana_dapp
```

### Test Coverage

The test suite includes:

1. **Basic Price Fetch Test**
   - Verifies price is fetched successfully
   - Checks price is within reasonable range
   - Validates data types

2. **Account Storage Test**
   - Confirms ResultAccount structure
   - Validates data persistence

3. **Multiple Queries Test**
   - Tests reliability with multiple consecutive calls
   - Verifies each query returns valid data

### Test Output Example

```
Chainlink Solana DApp - SOL/USD Price Oracle
  ✓ Successfully queries SOL/USD Price Feed (2341ms)
    ✓ SOL/USD Price: $142.35
    ✓ Raw Value: 14235000000
  ✓ Stores price data correctly in ResultAccount (1823ms)
  ✓ Multiple queries return valid prices (5234ms)
    ✓ Queried 3 prices: [$142.35, $142.36, $142.35]

3 passing (9.4s)
```

---

## Deployment

### Deploy to Devnet

1. **Ensure you have SOL in your wallet**
```bash
solana balance
```

2. **Deploy the program**
```bash
anchor deploy
```

3. **Note the program ID**
```bash
Program Id: YOUR_PROGRAM_ID
```

4. **Update frontend configuration**

Edit `app/src/utils/programConfig.ts`:
```typescript
export const PROGRAM_ID = new PublicKey("YOUR_PROGRAM_ID");
```

5. **Build and deploy frontend**
```bash
cd app
npm run build
# Deploy dist/ folder to your hosting service
```

### Hosting Options

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Use `gh-pages` branch
- **Fleek**: Decentralized hosting on IPFS

---

## Troubleshooting

### Common Issues

#### 1. "Program ID mismatch"
**Problem**: Program ID in code doesn't match deployed program.

**Solution**:
```bash
# Get current program ID
solana address -k ./target/deploy/chainlink_solana_dapp-keypair.json

# Update lib.rs and Anchor.toml
# Rebuild: anchor build
```

#### 2. "Insufficient funds"
**Problem**: Wallet doesn't have enough SOL.

**Solution**:
```bash
solana airdrop 2 $(solana-keygen pubkey ./id.json) --url devnet
```

#### 3. "Transaction simulation failed"
**Problem**: Smart contract error or network issue.

**Solution**:
- Check Solana network status: https://status.solana.com/
- Verify Chainlink feed addresses are correct
- Check wallet has sufficient SOL
- Review program logs: `solana logs`

#### 4. "Wallet not connecting"
**Problem**: Frontend can't connect to wallet.

**Solution**:
- Ensure wallet extension is installed
- Refresh the page
- Check browser console for errors
- Try different wallet (Phantom, Solflare)

#### 5. "Node version error"
**Problem**: npm install shows `EBADENGINE` warnings or fails due to Node version.

**Solution**:
The project requires Node.js >= 20.19.0 (or >= 22.12.0). If you see warnings about unsupported engines:
```bash
# Install nvm (Node Version Manager) if not already installed
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install correct Node version (20.19.0 or higher)
nvm install 20.19.0
nvm use 20.19.0

# Or install latest LTS (22.x)
nvm install --lts
nvm use --lts

# Verify
node --version

# After upgrading, reinstall dependencies
cd app
rm -rf node_modules package-lock.json
npm install
```

#### 6. "Anchor build fails"
**Problem**: Rust or Anchor version issues.

**Solution**:
```bash
# Update Rust
rustup update

# Reinstall Anchor
cargo install --git https://github.com/coral-xyz/anchor anchor-cli --locked --force

# Clean and rebuild
anchor clean
anchor build
```

### Getting Help

- **Anchor Documentation**: https://www.anchor-lang.com/
- **Solana Documentation**: https://docs.solana.com/
- **Chainlink Docs**: https://docs.chain.link/solana
- **GitHub Issues**: Open an issue in this repository
- **Discord**: Join Solana and Chainlink Discord servers

---

## Chainlink Oracle Information

### What is Chainlink?

Chainlink is a decentralized oracle network that enables smart contracts to securely access off-chain data feeds, web APIs, and traditional bank payments.

### Why Use Chainlink?

1. **Decentralized**: Multiple independent node operators
2. **Reliable**: High-quality data from premium sources
3. **Secure**: Cryptographically signed data
4. **Accurate**: Aggregated from multiple sources

### Available Price Feeds on Solana

Check the official Chainlink documentation for a complete list of available price feeds:
https://docs.chain.link/data-feeds/price-feeds/addresses?network=solana

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow Rust and TypeScript best practices
- Add tests for new features
- Update documentation
- Use conventional commit messages
- Ensure all tests pass before submitting PR

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- **Chainlink** - For providing decentralized oracle infrastructure
- **Solana** - For the high-performance blockchain platform
- **Anchor** - For the amazing Solana development framework
- **Project Serum** - For Solana wallet adapter

---

## Resources

- [Chainlink Documentation](https://docs.chain.link/)
- [Solana Documentation](https://docs.solana.com/)
- [Anchor Book](https://book.anchor-lang.com/)
- [Solana Cookbook](https://solanacookbook.com/)
- [Rust Programming Language](https://doc.rust-lang.org/book/)
- [React Documentation](https://react.dev/)

---

## Contact

For questions or support:
- GitHub Issues: [Create an issue](https://github.com/YOUR_USERNAME/chainlink-solana-dapp/issues)
- Twitter: [@YourTwitter](https://twitter.com/YourTwitter)
- Discord: Join our community server

---

<div align="center">

**Built with ❤️ using Chainlink, Solana, and React**

[Report Bug](https://github.com/YOUR_USERNAME/chainlink-solana-dapp/issues) · [Request Feature](https://github.com/YOUR_USERNAME/chainlink-solana-dapp/issues)

</div>
