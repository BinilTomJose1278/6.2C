# Blockchain Pet Shop DApp

A decentralized application (DApp) for pet adoption built on Ethereum blockchain using MetaMask and Ganache.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MetaMask browser extension
- Ganache (local blockchain)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Truffle Globally**
   ```bash
   npm install -g truffle
   ```

3. **Start Ganache**
   - Download and install Ganache from [https://trufflesuite.com/ganache/](https://trufflesuite.com/ganache/)
   - Start Ganache and note the RPC URL (usually `http://127.0.0.1:7545`)

4. **Compile and Deploy Smart Contracts**
   ```bash
   truffle compile
   truffle migrate --reset
   ```

5. **Run Tests**
   ```bash
   truffle test
   ```

6. **Start the DApp**
   ```bash
   npm run dev
   ```

## 🔧 Setup Instructions

### 1. MetaMask Setup

1. **Install MetaMask Extension**
   - Go to [https://metamask.io/](https://metamask.io/)
   - Install the browser extension
   - Create a new wallet or import existing one

2. **Add Ganache Network**
   - Open MetaMask
   - Click on network dropdown (usually shows "Ethereum Mainnet")
   - Select "Add Network"
   - Fill in the following details:
     - **Network Name**: Ganache
     - **New RPC URL**: `http://127.0.0.1:7545`
     - **Chain ID**: `1337`
     - **Currency Symbol**: ETH
     - **Block Explorer URL**: (leave blank)

3. **Import Ganache Account**
   - Copy a private key from Ganache
   - In MetaMask, click on account icon → Import Account
   - Paste the private key

### 2. Ganache Configuration

1. **Start Ganache**
   - Launch Ganache application
   - Ensure it's running on port 7545
   - Note the RPC URL: `http://127.0.0.1:7545`

2. **Network Settings**
   - **Hostname**: 127.0.0.1
   - **Port**: 7545
   - **Network ID**: 1337
   - **Gas Limit**: 6721975

### 3. Smart Contract Deployment

1. **Compile Contracts**
   ```bash
   truffle compile
   ```

2. **Deploy to Ganache**
   ```bash
   truffle migrate --reset
   ```

3. **Verify Deployment**
   - Check Ganache for the deployed contract
   - Note the contract address

## 🧪 Test Cases

The project includes comprehensive tests covering:

- **Basic Contract Functions**
  - Contract deployment
  - Initial state verification
  - Pet slot count validation

- **Pet Adoption**
  - Successful adoption
  - Duplicate adoption prevention
  - Invalid pet ID rejection

- **Multiple Adoptions**
  - Multiple users adopting different pets
  - Total adoption count tracking

- **View Functions**
  - Adopter retrieval
  - Adoption status checking
  - Bulk adopter retrieval

- **Edge Cases**
  - Boundary value testing
  - State consistency verification

## 📱 DApp Features

- **Wallet Connection**: MetaMask integration
- **Pet Display**: Grid layout of 16 available pets
- **Adoption Process**: One-click pet adoption
- **Real-time Updates**: Live adoption status
- **Transaction Tracking**: Adoption confirmation
- **Responsive Design**: Mobile-friendly interface

## 🔗 Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Frontend  │    │   Web3.js   │    │  Smart     │
│   (HTML/JS) │◄──►│   Provider  │◄──►│  Contract  │
└─────────────┘    └─────────────┘    └─────────────┘
                           │
                           ▼
                   ┌─────────────┐
                   │   MetaMask  │
                   │   Extension │
                   └─────────────┘
                           │
                           ▼
                   ┌─────────────┐
                   │   Ganache   │
                   │  (Local     │
                   │  Blockchain)│
                   └─────────────┘
```

## 🛠️ Troubleshooting

### Common Issues

1. **MetaMask Connection Failed**
   - Ensure MetaMask is unlocked
   - Check if you're on the correct network (Ganache)
   - Verify the RPC URL in MetaMask

2. **Contract Not Found**
   - Run `truffle migrate --reset`
   - Check if Ganache is running
   - Verify network configuration

3. **Transaction Failed**
   - Ensure sufficient ETH balance in MetaMask
   - Check gas limit settings
   - Verify contract deployment

4. **Tests Failing**
   - Ensure Ganache is running
   - Check if contracts are compiled
   - Verify test network configuration

## 📊 Project Structure

```
blockchain-project/
├── contracts/          # Smart contracts
│   └── Adoption.sol
├── migrations/         # Deployment scripts
│   └── 1_deploy_contracts.js
├── test/              # Test files
│   └── TestAdoption.js
├── src/               # Frontend source
│   ├── index.html
│   └── js/
│       └── app.js
├── build/             # Compiled contracts (auto-generated)
├── truffle-config.js  # Truffle configuration
├── package.json       # Dependencies
└── README.md          # This file
```

## 🎯 Learning Objectives

This project demonstrates:

- **Smart Contract Development**: Solidity contract creation and deployment
- **DApp Architecture**: Frontend-backend blockchain integration
- **Wallet Integration**: MetaMask connection and transaction handling
- **Testing**: Comprehensive smart contract testing
- **Blockchain Interaction**: Web3.js and contract method calls
- **Local Development**: Ganache setup and configuration

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review the test cases
- Ensure all prerequisites are met
- Verify network configurations
