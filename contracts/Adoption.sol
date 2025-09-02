// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Adoption {
    address[16] public adopters;
    
    // Adopting a pet
    function adopt(uint petId) public returns (uint) {
        require(petId >= 0 && petId <= 15, "Pet ID must be between 0 and 15");
        require(adopters[petId] == address(0), "Pet already adopted");
        
        adopters[petId] = msg.sender;
        return petId;
    }
    
    // Retrieving the adopters
    function getAdopters() public view returns (address[16] memory) {
        return adopters;
    }
    
    // Get adopter of a specific pet
    function getAdopter(uint petId) public view returns (address) {
        require(petId >= 0 && petId <= 15, "Pet ID must be between 0 and 15");
        return adopters[petId];
    }
    
    // Check if a pet is adopted
    function isAdopted(uint petId) public view returns (bool) {
        require(petId >= 0 && petId <= 15, "Pet ID must be between 0 and 15");
        return adopters[petId] != address(0);
    }
    
    // Get total adopted pets
    function getTotalAdopted() public view returns (uint) {
        uint count = 0;
        for (uint i = 0; i < 16; i++) {
            if (adopters[i] != address(0)) {
                count++;
            }
        }
        return count;
    }
}
