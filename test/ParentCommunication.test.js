const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ParentCommunicationLog", function () {
  let Contract, contract, owner, teacher, parent;

  beforeEach(async () => {
    [owner, teacher, parent] = await ethers.getSigners();
    Contract = await ethers.getContractFactory("ParentCommunicationLog");
    contract = await Contract.deploy();
    await contract.deployed();

    await contract.assignRole(teacher.address, 2); // TEACHER
    await contract.assignRole(parent.address, 3); // PARENT
  });

  it("should register student and create entry", async () => {
    await contract.connect(teacher).registerStudent("Alice");
    const s = await contract.students(1);
    expect(s.name).to.equal("Alice");

    await contract.connect(teacher).createLogEntry(1, "Behavior", "Talked to parent");
    const e = await contract.logEntries(1);
    expect(e.studentId).to.equal(1);
  });

  it("parent acknowledges entry", async () => {
    await contract.connect(teacher).registerStudent("Bob");
    await contract.connect(teacher).createLogEntry(1, "Math", "Late submission");
    await contract.connect(parent).acknowledgeEntry(1);
    const e = await contract.logEntries(1);
    expect(e.parentAcknowledged).to.equal(true);
  });

  it("parent accepts pledge", async () => {
    await contract.connect(parent).acceptPledge();
    const ts = await contract.pledgeAcceptedAt(parent.address);
    expect(ts.toNumber()).to.be.gt(0);
  });
});
