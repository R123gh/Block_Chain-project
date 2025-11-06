// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract ParentCommunicationLog is Ownable {
    enum Role { NONE, ADMIN, TEACHER, PARENT }

    struct Student {
        uint256 id;
        string name;
        address parent;
        bool exists;
    }

    struct LogEntry {
        uint256 entryId;
        uint256 studentId;
        address createdBy;
        string subject;
        string message;
        uint256 timestamp;
        bool parentAcknowledged;
        address acknowledgedBy;
        uint256 lastEditedAt;
        address lastEditedBy;
        bool exists;
    }

    // ─────────────────────────────────────────────
    // Storage
    mapping(address => Role) public roles;
    mapping(uint256 => Student) public students;
    mapping(uint256 => LogEntry) public logEntries;
    mapping(uint256 => uint256[]) private studentEntries;
    mapping(address => uint256) public pledgeAcceptedAt;

    uint256 public studentCount;
    uint256 public entryCount;

    // ─────────────────────────────────────────────
    // Events
    event RoleAssigned(address indexed who, Role role, address indexed by);
    event StudentRegistered(uint256 indexed id, string name, address parent);
    event EntryCreated(uint256 indexed id, uint256 studentId);
    event EntryEdited(uint256 indexed id, address editor);
    event EntryAcknowledged(uint256 indexed id, address parent);
    event PledgeAccepted(address indexed parent);

    // ─────────────────────────────────────────────
    // Modifiers
    modifier onlyRole(Role r) {
        require(roles[msg.sender] == r || msg.sender == owner(), "Access denied");
        _;
    }

    modifier onlyRoles(Role r1, Role r2) {
        require(
            roles[msg.sender] == r1 || roles[msg.sender] == r2 || msg.sender == owner(),
            "Access denied"
        );
        _;
    }

    // ─────────────────────────────────────────────
    // Constructor
    constructor() Ownable(msg.sender) {
        roles[msg.sender] = Role.ADMIN;
        emit RoleAssigned(msg.sender, Role.ADMIN, msg.sender);
    }

    // ─────────────────────────────────────────────
    // Role Management
    function assignRole(address _who, Role _role) external onlyRole(Role.ADMIN) {
        roles[_who] = _role;
        emit RoleAssigned(_who, _role, msg.sender);
    }

    function getRole(address _who) external view returns (Role) {
        return roles[_who];
    }

    // ─────────────────────────────────────────────
    // Student Management
    function registerStudent(string calldata _name, address _parent)
        external
        onlyRoles(Role.ADMIN, Role.TEACHER)
    {
        require(_parent != address(0), "Invalid parent");
        studentCount++;
        students[studentCount] = Student(studentCount, _name, _parent, true);
        emit StudentRegistered(studentCount, _name, _parent);
    }

    function getStudent(uint256 _id)
        external
        view
        returns (Student memory)
    {
        require(students[_id].exists, "Student not found");
        return students[_id];
    }

    // ─────────────────────────────────────────────
    // Log Entry Management
    function createLogEntry(
        uint256 _studentId,
        string calldata _subject,
        string calldata _message
    ) external onlyRoles(Role.ADMIN, Role.TEACHER) {
        require(students[_studentId].exists, "Student not exist");
        entryCount++;
        logEntries[entryCount] = LogEntry({
            entryId: entryCount,
            studentId: _studentId,
            createdBy: msg.sender,
            subject: _subject,
            message: _message,
            timestamp: block.timestamp,
            parentAcknowledged: false,
            acknowledgedBy: address(0),
            lastEditedAt: 0,
            lastEditedBy: address(0),
            exists: true
        });
        studentEntries[_studentId].push(entryCount);
        emit EntryCreated(entryCount, _studentId);
    }

    function editLogEntry(
        uint256 _id,
        string calldata _subject,
        string calldata _message
    ) external onlyRoles(Role.ADMIN, Role.TEACHER) {
        require(logEntries[_id].exists, "Not exist");
        LogEntry storage e = logEntries[_id];
        require(msg.sender == e.createdBy || roles[msg.sender] == Role.ADMIN, "Not creator or admin");
        e.subject = _subject;
        e.message = _message;
        e.lastEditedAt = block.timestamp;
        e.lastEditedBy = msg.sender;
        emit EntryEdited(_id, msg.sender);
    }

    function getEntriesForStudent(uint256 _id)
        external
        view
        returns (LogEntry[] memory)
    {
        require(students[_id].exists, "Student not exist");
        uint256[] memory ids = studentEntries[_id];
        LogEntry[] memory arr = new LogEntry[](ids.length);
        for (uint256 i = 0; i < ids.length; i++) {
            arr[i] = logEntries[ids[i]];
        }
        return arr;
    }

    // ─────────────────────────────────────────────
    // Parent Interactions
    function acknowledgeEntry(uint256 _id) external onlyRole(Role.PARENT) {
        require(logEntries[_id].exists, "Not exist");
        LogEntry storage e = logEntries[_id];
        uint256 studentId = e.studentId;
        require(students[studentId].parent == msg.sender, "Not your child");
        e.parentAcknowledged = true;
        e.acknowledgedBy = msg.sender;
        emit EntryAcknowledged(_id, msg.sender);
    }

    function acceptPledge() external onlyRole(Role.PARENT) {
        pledgeAcceptedAt[msg.sender] = block.timestamp;
        emit PledgeAccepted(msg.sender);
    }

    function hasAcceptedPledge(address parent) external view returns (bool) {
        return pledgeAcceptedAt[parent] != 0;
    }

    // ─────────────────────────────────────────────
    // Utility Getters
    function getStudentLogsCount(uint256 _studentId) external view returns (uint256) {
        return studentEntries[_studentId].length;
    }

    function getAllStudents() external view returns (Student[] memory) {
        Student[] memory list = new Student[](studentCount);
        for (uint256 i = 1; i <= studentCount; i++) {
            list[i - 1] = students[i];
        }
        return list;
    }

    function getAllLogs() external view returns (LogEntry[] memory) {
        LogEntry[] memory list = new LogEntry[](entryCount);
        for (uint256 i = 1; i <= entryCount; i++) {
            list[i - 1] = logEntries[i];
        }
        return list;
    }
}
