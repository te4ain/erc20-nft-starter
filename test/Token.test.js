const { expect } = require("chai");
const hre = require("hardhat");

describe("AranToken", function () {
  let token, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await hre.ethers.getSigners();
    const AranToken = await hre.ethers.getContractFactory("AranToken");
    token = await AranToken.deploy("AranToken", "ARAN", 1000);
    await token.waitForDeployment();
  });

  it("should set the correct name and symbol", async function () {
    expect(await token.name()).to.equal("AranToken");
    expect(await token.symbol()).to.equal("ARAN");
  });

  it("should mint initial supply to owner", async function () {
    const decimals = await token.decimals();
    const expected = BigInt(1000) * 10n ** decimals;
    expect(await token.balanceOf(owner.address)).to.equal(expected);
  });

  it("should allow owner to mint", async function () {
    await token.mint(addr1.address, 500n);
    expect(await token.balanceOf(addr1.address)).to.equal(500n);
  });

  it("should prevent non-owner from minting", async function () {
    await expect(
      token.connect(addr1).mint(addr1.address, 500n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });

  it("should allow owner to burn", async function () {
    const before = await token.balanceOf(owner.address);
    await token.burn(100n);
    expect(await token.balanceOf(owner.address)).to.equal(before - 100n);
  });

  it("should prevent non-owner from burning", async function () {
    await expect(
      token.connect(addr1).burn(100n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });
});
