const { expect } = require("chai");
const hre = require("hardhat");

describe("AranNFT", function () {
  let nft, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await hre.ethers.getSigners();
    const AranNFT = await hre.ethers.getContractFactory("AranNFT");
    nft = await AranNFT.deploy();
    await nft.waitForDeployment();
  });

  it("should set the correct name and symbol", async function () {
    expect(await nft.name()).to.equal("AranNFT");
    expect(await nft.symbol()).to.equal("ANFT");
  });

  it("should mint an NFT with correct URI", async function () {
    const uri = "ipfs://QmTest123";
    await nft.safeMint(addr1.address, uri);
    expect(await nft.ownerOf(0)).to.equal(addr1.address);
    expect(await nft.tokenURI(0)).to.equal(uri);
  });

  it("should increment token IDs", async function () {
    await nft.safeMint(owner.address, "ipfs://1");
    await nft.safeMint(owner.address, "ipfs://2");
    expect(await nft.totalMinted()).to.equal(2n);
    expect(await nft.tokenURI(1)).to.equal("ipfs://2");
  });

  it("should prevent non-owner from minting", async function () {
    await expect(
      nft.connect(addr1).safeMint(addr1.address, "ipfs://x")
    ).to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
  });

  it("should support ERC721 interface", async function () {
    // ERC721 interface ID: 0x80ac58cd
    expect(await nft.supportsInterface("0x80ac58cd")).to.be.true;
  });
});
