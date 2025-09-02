// Pet Shop DApp - Main Application Logic
class PetShopDApp {
    constructor() {
        this.web3 = null;
        this.contract = null;
        this.accounts = [];
        this.currentAccount = null;
        this.pets = [];
        
        this.init();
    }

    async init() {
        try {
            await this.checkWeb3();
            await this.initContract();
            this.bindEvents();
            await this.loadPets();
        } catch (error) {
            console.error('Initialization error:', error);
            this.showError('Failed to initialize DApp: ' + error.message);
        }
    }

    async checkWeb3() {
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            this.web3 = new Web3(window.ethereum);
            console.log('MetaMask detected!');
        } else if (typeof window.web3 !== 'undefined') {
            this.web3 = new Web3(window.web3.currentProvider);
            console.log('Legacy web3 detected!');
        } else {
            throw new Error('No web3 provider detected. Please install MetaMask!');
        }
    }

    async initContract() {
        try {
            // Get the contract artifact
            const response = await fetch('/build/contracts/Adoption.json');
            const contractArtifact = await response.json();
            
            // Create contract instance
            this.contract = new this.web3.eth.Contract(
                contractArtifact.abi,
                contractArtifact.networks[this.web3.currentProvider.networkVersion]?.address
            );
            
            console.log('Contract initialized:', this.contract);
        } catch (error) {
            console.error('Contract initialization error:', error);
            throw new Error('Failed to initialize smart contract');
        }
    }

    bindEvents() {
        // Connect wallet button
        document.getElementById('connect-wallet').addEventListener('click', () => {
            this.connectWallet();
        });

        // Listen for account changes
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                this.handleAccountsChanged(accounts);
            });

            window.ethereum.on('chainChanged', (chainId) => {
                window.location.reload();
            });
        }
    }

    async connectWallet() {
        try {
            const button = document.getElementById('connect-wallet');
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Connecting...';

            // Request account access
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });

            await this.handleAccountsChanged(accounts);
            
            button.innerHTML = '<i class="fas fa-check me-2"></i>Connected';
            button.classList.remove('btn-light');
            button.classList.add('btn-success');
            
        } catch (error) {
            console.error('Wallet connection error:', error);
            this.showError('Failed to connect wallet: ' + error.message);
            
            const button = document.getElementById('connect-wallet');
            button.disabled = false;
            button.innerHTML = '<i class="fas fa-plug me-2"></i>Connect MetaMask';
        }
    }

    async handleAccountsChanged(accounts) {
        if (accounts.length === 0) {
            this.currentAccount = null;
            this.updateWalletStatus('Not connected');
            this.hideAccountInfo();
        } else if (accounts[0] !== this.currentAccount) {
            this.currentAccount = accounts[0];
            this.accounts = accounts;
            await this.updateAccountInfo();
            await this.loadPets();
        }
    }

    async updateAccountInfo() {
        try {
            const networkId = await this.web3.eth.net.getId();
            const balance = await this.web3.eth.getBalance(this.currentAccount);
            const networkName = this.getNetworkName(networkId);
            
            document.getElementById('account-address').textContent = 
                this.currentAccount.substring(0, 6) + '...' + this.currentAccount.substring(38);
            document.getElementById('network-name').textContent = networkName;
            document.getElementById('account-balance').textContent = 
                this.web3.utils.fromWei(balance, 'ether');
            
            this.updateWalletStatus('Connected to ' + networkName);
            this.showAccountInfo();
            
        } catch (error) {
            console.error('Error updating account info:', error);
        }
    }

    getNetworkName(networkId) {
        const networks = {
            1: 'Ethereum Mainnet',
            3: 'Ropsten Testnet',
            4: 'Rinkeby Testnet',
            5: 'Goerli Testnet',
            42: 'Kovan Testnet',
            1337: 'Local Network (Ganache)',
            5777: 'Local Network (Ganache)'
        };
        return networks[networkId] || `Network ${networkId}`;
    }

    updateWalletStatus(status) {
        document.getElementById('wallet-status').textContent = status;
    }

    showAccountInfo() {
        document.getElementById('account-info').style.display = 'block';
    }

    hideAccountInfo() {
        document.getElementById('account-info').style.display = 'none';
    }

    async loadPets() {
        try {
            if (!this.contract) return;

            document.getElementById('loading').style.display = 'block';
            document.getElementById('pets-container').innerHTML = '';

            // Get adopters from contract
            const adopters = await this.contract.methods.getAdopters().call();
            
            // Create pet data
            this.pets = [];
            for (let i = 0; i < 16; i++) {
                this.pets.push({
                    id: i,
                    name: this.getPetName(i),
                    picture: this.getPetPicture(i),
                    age: this.getPetAge(i),
                    breed: this.getPetBreed(i),
                    adopted: adopters[i] !== '0x0000000000000000000000000000000000000000',
                    adopter: adopters[i]
                });
            }

            this.renderPets();
            this.updateTotalAdopted();
            
        } catch (error) {
            console.error('Error loading pets:', error);
            this.showError('Failed to load pets: ' + error.message);
        } finally {
            document.getElementById('loading').style.display = 'none';
        }
    }

    getPetName(id) {
        const names = [
            'Buddy', 'Max', 'Charlie', 'Cooper', 'Jack', 'Toby', 'Bear', 'Duke',
            'Rocky', 'Bentley', 'Winston', 'Murphy', 'Lucky', 'Oliver', 'Sam', 'Teddy'
        ];
        return names[id] || `Pet ${id}`;
    }

    getPetPicture(id) {
        return `https://picsum.photos/300/200?random=${id}`;
    }

    getPetAge(id) {
        return Math.floor(Math.random() * 10) + 1;
    }

    getPetBreed(id) {
        const breeds = [
            'Golden Retriever', 'Labrador', 'German Shepherd', 'Bulldog', 'Poodle',
            'Beagle', 'Rottweiler', 'Yorkshire Terrier', 'Boxer', 'Dachshund',
            'Shih Tzu', 'Great Dane', 'Chihuahua', 'Siberian Husky', 'Pomeranian', 'Maltese'
        ];
        return breeds[id] || 'Mixed Breed';
    }

    renderPets() {
        const container = document.getElementById('pets-container');
        container.innerHTML = '';

        this.pets.forEach(pet => {
            const petCard = this.createPetCard(pet);
            container.appendChild(petCard);
        });
    }

    createPetCard(pet) {
        const card = document.createElement('div');
        card.className = `card pet-card ${pet.adopted ? 'adopted' : ''}`;
        card.innerHTML = `
            <div class="status-badge">
                ${pet.adopted ? 
                    '<span class="badge bg-success">Adopted</span>' : 
                    '<span class="badge bg-primary">Available</span>'
                }
            </div>
            <img src="${pet.picture}" class="card-img-top" alt="${pet.name}" style="height: 200px; object-fit: cover;">
            <div class="card-body">
                <h5 class="card-title">${pet.name}</h5>
                <p class="card-text">
                    <strong>Age:</strong> ${pet.age} years<br>
                    <strong>Breed:</strong> ${pet.breed}
                </p>
                ${pet.adopted ? 
                    `<p class="text-muted"><small>Adopted by: ${pet.adopter.substring(0, 6)}...${pet.adopter.substring(38)}</small></p>` :
                    `<button class="btn btn-primary adopt-btn" data-pet-id="${pet.id}">
                        <i class="fas fa-heart me-2"></i>Adopt Me!
                    </button>`
                }
            </div>
        `;

        // Add click event for adopt button
        if (!pet.adopted) {
            const adoptBtn = card.querySelector('.adopt-btn');
            adoptBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.adoptPet(pet.id);
            });
        }

        return card;
    }

    async adoptPet(petId) {
        if (!this.currentAccount) {
            this.showError('Please connect your wallet first');
            return;
        }

        try {
            const button = document.querySelector(`[data-pet-id="${petId}"]`);
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';

            // Call the adopt function
            const result = await this.contract.methods.adopt(petId).send({
                from: this.currentAccount,
                gas: 300000
            });

            this.showTransactionStatus('Pet adopted successfully!', 'success');
            await this.loadPets(); // Refresh the display
            
        } catch (error) {
            console.error('Adoption error:', error);
            this.showError('Failed to adopt pet: ' + error.message);
            
            const button = document.querySelector(`[data-pet-id="${petId}"]`);
            button.disabled = false;
            button.innerHTML = '<i class="fas fa-heart me-2"></i>Adopt Me!';
        }
    }

    updateTotalAdopted() {
        const adoptedCount = this.pets.filter(pet => pet.adopted).length;
        document.getElementById('total-adopted').textContent = adoptedCount;
    }

    showTransactionStatus(message, type = 'info') {
        const container = document.getElementById('transaction-status');
        const messageEl = document.getElementById('transaction-message');
        
        messageEl.textContent = message;
        container.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            container.style.display = 'none';
        }, 5000);
    }

    showError(message) {
        const container = document.getElementById('error-container');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle me-2"></i>
            ${message}
            <button type="button" class="btn-close float-end" onclick="this.parentElement.remove()"></button>
        `;
        
        container.appendChild(errorDiv);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (errorDiv.parentElement) {
                errorDiv.remove();
            }
        }, 10000);
    }
}

// Initialize the DApp when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PetShopDApp();
});
