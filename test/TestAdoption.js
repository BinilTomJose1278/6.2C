const Adoption = artifacts.require("Adoption");

contract("Adoption", function(accounts) {
  let adoption;
  const owner = accounts[0];
  const adopter1 = accounts[1];
  const adopter2 = accounts[2];

  beforeEach(async function() {
    adoption = await Adoption.new();
  });

  describe("Basic Contract Functions", function() {
    it("should deploy the contract successfully", async function() {
      assert.ok(adoption.address);
    });

    it("should have 16 pet slots", async function() {
      const adopters = await adoption.getAdopters();
      assert.equal(adopters.length, 16, "Should have 16 pet slots");
    });

    it("should initialize all pets as unadopted", async function() {
      for (let i = 0; i < 16; i++) {
        const adopter = await adoption.getAdopter(i);
        assert.equal(adopter, "0x0000000000000000000000000000000000000000", 
          `Pet ${i} should not be adopted initially`);
      }
    });
  });

  describe("Pet Adoption", function() {
    it("should allow adoption of a pet", async function() {
      const petId = 5;
      const result = await adoption.adopt(petId, { from: adopter1 });
      
      // Check the adoption was recorded
      const adopter = await adoption.getAdopter(petId);
      assert.equal(adopter, adopter1, "Pet should be adopted by the correct address");
      
      // Check the adoption status
      const isAdopted = await adoption.isAdopted(petId);
      assert.equal(isAdopted, true, "Pet should be marked as adopted");
    });

    it("should return the correct pet ID when adopting", async function() {
      const petId = 3;
      const result = await adoption.adopt(petId, { from: adopter1 });
      assert.equal(result, petId, "Should return the adopted pet ID");
    });

    it("should prevent adoption of already adopted pets", async function() {
      const petId = 7;
      
      // First adoption should succeed
      await adoption.adopt(petId, { from: adopter1 });
      
      // Second adoption should fail
      try {
        await adoption.adopt(petId, { from: adopter2 });
        assert.fail("Should not allow adoption of already adopted pet");
      } catch (error) {
        assert(error.message.includes("Pet already adopted"), 
          "Should throw 'Pet already adopted' error");
      }
    });

    it("should reject invalid pet IDs", async function() {
      const invalidIds = [-1, 16, 100];
      
      for (let id of invalidIds) {
        try {
          await adoption.adopt(id, { from: adopter1 });
          assert.fail(`Should not allow adoption of invalid pet ID: ${id}`);
        } catch (error) {
          assert(error.message.includes("Pet ID must be between 0 and 15"), 
            `Should throw error for invalid pet ID: ${id}`);
        }
      }
    });
  });

  describe("Multiple Adoptions", function() {
    it("should allow multiple pets to be adopted by different users", async function() {
      const adoptions = [
        { petId: 0, adopter: adopter1 },
        { petId: 1, adopter: adopter2 },
        { petId: 15, adopter: owner }
      ];

      for (let adoptionData of adoptions) {
        await adoption.adopt(adoptionData.petId, { from: adoptionData.adopter });
        const adopter = await adoption.getAdopter(adoptionData.petId);
        assert.equal(adopter, adoptionData.adopter, 
          `Pet ${adoptionData.petId} should be adopted by ${adoptionData.adopter}`);
      }
    });

    it("should track total adopted pets correctly", async function() {
      const totalBefore = await adoption.getTotalAdopted();
      assert.equal(totalBefore, 0, "Should start with 0 adopted pets");

      // Adopt 3 pets
      await adoption.adopt(0, { from: adopter1 });
      await adoption.adopt(5, { from: adopter2 });
      await adoption.adopt(10, { from: owner });

      const totalAfter = await adoption.getTotalAdopted();
      assert.equal(totalAfter, 3, "Should have 3 adopted pets");
    });
  });

  describe("View Functions", function() {
    it("should return correct adopter for specific pet", async function() {
      const petId = 8;
      await adoption.adopt(petId, { from: adopter1 });
      
      const adopter = await adoption.getAdopter(petId);
      assert.equal(adopter, adopter1, "Should return correct adopter");
    });

    it("should return all adopters correctly", async function() {
      // Adopt pets at specific positions
      await adoption.adopt(2, { from: adopter1 });
      await adoption.adopt(7, { from: adopter2 });
      
      const adopters = await adoption.getAdopters();
      
      // Check specific positions
      assert.equal(adopters[2], adopter1, "Pet 2 should be adopted by adopter1");
      assert.equal(adopters[7], adopter2, "Pet 7 should be adopted by adopter2");
      
      // Check unadopted positions
      assert.equal(adopters[0], "0x0000000000000000000000000000000000000000", 
        "Pet 0 should not be adopted");
    });
  });

  describe("Edge Cases", function() {
    it("should handle adoption at boundary values", async function() {
      // Test first pet (ID 0)
      await adoption.adopt(0, { from: adopter1 });
      let adopter = await adoption.getAdopter(0);
      assert.equal(adopter, adopter1, "First pet should be adoptable");

      // Test last pet (ID 15)
      await adoption.adopt(15, { from: adopter2 });
      adopter = await adoption.getAdopter(15);
      assert.equal(adopter, adopter2, "Last pet should be adoptable");
    });

    it("should maintain adoption state after multiple operations", async function() {
      const petId = 12;
      
      // Adopt pet
      await adoption.adopt(petId, { from: adopter1 });
      let isAdopted = await adoption.isAdopted(petId);
      assert.equal(isAdopted, true, "Pet should be adopted");

      // Check multiple times
      isAdopted = await adoption.isAdopted(petId);
      assert.equal(isAdopted, true, "Pet should remain adopted");

      // Get adopter multiple times
      const adopter = await adoption.getAdopter(petId);
      assert.equal(adopter, adopter1, "Adopter should remain consistent");
    });
  });
});
