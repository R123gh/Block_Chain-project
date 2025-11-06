const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying from:", deployer.address);

  const Contract = await ethers.getContractFactory("ParentCommunicationLog");
  const instance = await Contract.deploy();
  await instance.deployed();

  console.log("✅ Deployed to:", instance.address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
