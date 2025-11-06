// utils.js — shared wallet + role helpers
async function connectWallet() {
  if (!window.ethereum) {
    alert("Please install MetaMask!");
    return null;
  }
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = provider.getSigner();
  const address = await signer.getAddress();
  return { provider, signer, address };
}

async function getContract(signerOrProvider) {
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
}

async function getUserRole(contract, address) {
  const role = await contract.getRole(address);
  const roles = ["NONE", "ADMIN", "TEACHER", "PARENT"];
  return roles[role];
}
