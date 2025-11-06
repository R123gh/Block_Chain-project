// ---------------- CONFIG -----------------
const CONTRACT_ADDRESS = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";
const CONTRACT_ABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "owner",
          "type": "address"
        }
      ],
      "name": "OwnableInvalidOwner",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "OwnableUnauthorizedAccount",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "parent",
          "type": "address"
        }
      ],
      "name": "EntryAcknowledged",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "studentId",
          "type": "uint256"
        }
      ],
      "name": "EntryCreated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "editor",
          "type": "address"
        }
      ],
      "name": "EntryEdited",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "previousOwner",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "newOwner",
          "type": "address"
        }
      ],
      "name": "OwnershipTransferred",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "parent",
          "type": "address"
        }
      ],
      "name": "PledgeAccepted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "who",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "enum ParentCommunicationLog.Role",
          "name": "role",
          "type": "uint8"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "by",
          "type": "address"
        }
      ],
      "name": "RoleAssigned",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "parent",
          "type": "address"
        }
      ],
      "name": "StudentRegistered",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "acceptPledge",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        }
      ],
      "name": "acknowledgeEntry",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_who",
          "type": "address"
        },
        {
          "internalType": "enum ParentCommunicationLog.Role",
          "name": "_role",
          "type": "uint8"
        }
      ],
      "name": "assignRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_studentId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_subject",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_message",
          "type": "string"
        }
      ],
      "name": "createLogEntry",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_subject",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_message",
          "type": "string"
        }
      ],
      "name": "editLogEntry",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "entryCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getAllLogs",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "entryId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "studentId",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "createdBy",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "subject",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "message",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "timestamp",
              "type": "uint256"
            },
            {
              "internalType": "bool",
              "name": "parentAcknowledged",
              "type": "bool"
            },
            {
              "internalType": "address",
              "name": "acknowledgedBy",
              "type": "address"
            },
            {
              "internalType": "uint256",
              "name": "lastEditedAt",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "lastEditedBy",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "exists",
              "type": "bool"
            }
          ],
          "internalType": "struct ParentCommunicationLog.LogEntry[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getAllStudents",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "id",
              "type": "uint256"
            },
            {
              "internalType": "string",
              "name": "name",
              "type": "string"
            },
            {
              "internalType": "address",
              "name": "parent",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "exists",
              "type": "bool"
            }
          ],
          "internalType": "struct ParentCommunicationLog.Student[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        }
      ],
      "name": "getEntriesForStudent",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "entryId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "studentId",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "createdBy",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "subject",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "message",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "timestamp",
              "type": "uint256"
            },
            {
              "internalType": "bool",
              "name": "parentAcknowledged",
              "type": "bool"
            },
            {
              "internalType": "address",
              "name": "acknowledgedBy",
              "type": "address"
            },
            {
              "internalType": "uint256",
              "name": "lastEditedAt",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "lastEditedBy",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "exists",
              "type": "bool"
            }
          ],
          "internalType": "struct ParentCommunicationLog.LogEntry[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_who",
          "type": "address"
        }
      ],
      "name": "getRole",
      "outputs": [
        {
          "internalType": "enum ParentCommunicationLog.Role",
          "name": "",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_id",
          "type": "uint256"
        }
      ],
      "name": "getStudent",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "id",
              "type": "uint256"
            },
            {
              "internalType": "string",
              "name": "name",
              "type": "string"
            },
            {
              "internalType": "address",
              "name": "parent",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "exists",
              "type": "bool"
            }
          ],
          "internalType": "struct ParentCommunicationLog.Student",
          "name": "",
          "type": "tuple"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_studentId",
          "type": "uint256"
        }
      ],
      "name": "getStudentLogsCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "parent",
          "type": "address"
        }
      ],
      "name": "hasAcceptedPledge",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "logEntries",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "entryId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "studentId",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "createdBy",
          "type": "address"
        },
        {
          "internalType": "string",
          "name": "subject",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "message",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "timestamp",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "parentAcknowledged",
          "type": "bool"
        },
        {
          "internalType": "address",
          "name": "acknowledgedBy",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "lastEditedAt",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "lastEditedBy",
          "type": "address"
        },
        {
          "internalType": "bool",
          "name": "exists",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "pledgeAcceptedAt",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_name",
          "type": "string"
        },
        {
          "internalType": "address",
          "name": "_parent",
          "type": "address"
        }
      ],
      "name": "registerStudent",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "renounceOwnership",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "roles",
      "outputs": [
        {
          "internalType": "enum ParentCommunicationLog.Role",
          "name": "",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "studentCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "students",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "internalType": "address",
          "name": "parent",
          "type": "address"
        },
        {
          "internalType": "bool",
          "name": "exists",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "newOwner",
          "type": "address"
        }
      ],
      "name": "transferOwnership",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ];

let provider, signer, contract;
let currentAccount;

// ---------------- CONNECT WALLET -----------------
async function connectWallet() {
  if (typeof window.ethereum === "undefined") {
    alert("Please install MetaMask!");
    return;
  }

  const accounts = await ethereum.request({ method: "eth_requestAccounts" });
  currentAccount = accounts[0];
  document.getElementById("account").innerText = `Connected: ${currentAccount}`;

  provider = new ethers.providers.Web3Provider(window.ethereum);
  signer = provider.getSigner();
  contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

  await showUserRole();
}

// ---------------- SHOW ROLE -----------------
async function showUserRole() {
  try {
    const roleNum = await contract.roles(currentAccount);
    const roles = ["None", "Admin", "Teacher", "Parent"];
    const userRole = roles[roleNum] || "Unknown";

    document.getElementById("role").innerText = `Role: ${userRole}`;
  } catch (err) {
    console.error(err);
    document.getElementById("role").innerText = "Role: Unknown";
  }
}

// ---------------- ASSIGN ROLE -----------------
async function assignRole() {
  const addr = document.getElementById("assignAddress").value;
  const roleNum = parseInt(document.getElementById("assignRoleSelect").value);

  if (!addr || isNaN(roleNum)) return alert("Enter address and select a role");

  try {
    const tx = await contract.assignRole(addr, roleNum);
    await tx.wait();
    alert("✅ Role assigned successfully!");
  } catch (err) {
    console.error(err);
    alert("❌ Error assigning role");
  }
}

// ---------------- REGISTER STUDENT -----------------
async function registerStudent() {
  const name = document.getElementById("studentName").value;
  const parentAddr = document.getElementById("parentAddress").value;
  if (!name || !parentAddr) return alert("Enter name & parent address");

  try {
    const tx = await contract.registerStudent(name, parentAddr);
    await tx.wait();
    document.getElementById("registerMsg").innerText = "✅ Student registered successfully!";
  } catch (err) {
    console.error(err);
    alert("❌ Error registering student");
  }
}

// ---------------- CREATE ENTRY -----------------
async function createEntry() {
  const id = document.getElementById("studentId").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  if (!id || !subject || !message) return alert("Please fill all fields");

  try {
    const tx = await contract.createLogEntry(id, subject, message);
    await tx.wait();
    document.getElementById("entryMsg").innerText = "✅ Entry created successfully!";
  } catch (err) {
    console.error(err);
    alert("❌ Error creating entry");
  }
}

// ---------------- ACKNOWLEDGE ENTRY -----------------
async function acknowledgeEntry() {
  const entryId = document.getElementById("ackEntryId").value;
  if (!entryId) return alert("Enter entry ID");

  try {
    const tx = await contract.acknowledgeEntry(entryId);
    await tx.wait();
    alert("✅ Entry acknowledged successfully!");
  } catch (err) {
    console.error(err);
    alert("❌ Error acknowledging entry");
  }
}

// ---------------- ACCEPT PLEDGE -----------------
async function acceptPledge() {
  try {
    const tx = await contract.acceptPledge();
    await tx.wait();
    alert("✅ Pledge accepted!");
  } catch (err) {
    console.error(err);
    alert("❌ Error accepting pledge");
  }
}

// ---------------- VIEW ENTRIES -----------------
async function viewEntries() {
  const id = document.getElementById("viewStudentId").value;
  if (!id) return alert("Enter student ID");

  try {
    const entries = await contract.getEntriesForStudent(id);
    const container = document.getElementById("entries");
    container.innerHTML = "";

    if (entries.length === 0) {
      container.innerHTML = "<p class='text-gray-500'>No entries found.</p>";
      return;
    }

    entries.forEach(e => {
      const div = document.createElement("div");
      div.className = "p-4 mb-3 border rounded-lg bg-gray-50 shadow";
      div.innerHTML = `
        <p><b>ID:</b> ${e.entryId}</p>
        <p><b>Subject:</b> ${e.subject}</p>
        <p><b>Message:</b> ${e.message}</p>
        <p><b>Created By:</b> ${e.createdBy}</p>
        <p><b>Timestamp:</b> ${new Date(e.timestamp * 1000).toLocaleString()}</p>
        <p><b>Acknowledged:</b> ${e.parentAcknowledged ? "✅" : "❌"}</p>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    alert("❌ Error fetching entries");
  }
}

// ---------------- EVENT LISTENERS -----------------
document.getElementById("connectWallet").onclick = connectWallet;
document.getElementById("assignRole").onclick = assignRole;
document.getElementById("registerStudent").onclick = registerStudent;
document.getElementById("createEntry").onclick = createEntry;
document.getElementById("viewEntries").onclick = viewEntries;
document.getElementById("ackEntry").onclick = acknowledgeEntry;
document.getElementById("acceptPledge").onclick = acceptPledge;