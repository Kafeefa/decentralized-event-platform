import { ethers } from "ethers";
import hre from "hardhat";

async function main() {
  // connect to local blockchain
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  // use Hardhat account #0 private key
  const signer = new ethers.Wallet(
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    provider
  );

  // get compiled contract
  const artifact = await hre.artifacts.readArtifact("EventPlatform");

  // create contract factory
  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    signer
  );

  // deploy
  const contract = await factory.deploy();

  await contract.waitForDeployment();

  console.log("Deployed to:", await contract.getAddress());
}

main().catch(console.error);