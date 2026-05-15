const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // --- Deploy AranToken ---
  const tokenName = "AranToken";
  const tokenSymbol = "ARAN";
  const initialSupply = 1_000_000; // 1 million tokens

  const AranToken = await hre.ethers.getContractFactory("AranToken");
  const token = await AranToken.deploy(tokenName, tokenSymbol, initialSupply);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log(`AranToken deployed to: ${tokenAddress}`);

  // --- Deploy AranNFT ---
  const AranNFT = await hre.ethers.getContractFactory("AranNFT");
  const nft = await AranNFT.deploy();
  await nft.waitForDeployment();
  const nftAddress = await nft.getAddress();
  console.log(`AranNFT deployed to: ${nftAddress}`);

  // --- Verify on Etherscan (Sepolia) ---
  if (hre.network.name === "sepolia") {
    console.log("Waiting for block confirmations...");
    await token.deploymentTransaction().wait(5);
    await nft.deploymentTransaction().wait(5);

    await hre.run("verify:verify", {
      address: tokenAddress,
      constructorArguments: [tokenName, tokenSymbol, initialSupply],
    });

    await hre.run("verify:verify", {
      address: nftAddress,
      constructorArguments: [],
    });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
