// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SeedGuard {
    struct Seed {
        string uid;
        string dataHash;
        bool isUsed;
        bool exists;
    }

    mapping(string => Seed) public seeds;
    string[] public allUIDs;

    event UIDAdded(string uid, string dataHash);
    event UIDVerified(string uid, bool isUsed);
    event UIDMarkedUsed(string uid);

    function addUID(string memory _uid, string memory _dataHash) public {
        require(!seeds[_uid].exists, "UID already exists");
        
        seeds[_uid] = Seed({
            uid: _uid,
            dataHash: _dataHash,
            isUsed: false,
            exists: true
        });
        
        allUIDs.push(_uid);
        emit UIDAdded(_uid, _dataHash);
    }

    function verifyUID(string memory _uid) public view returns (bool exists, string memory dataHash, bool isUsed) {
        Seed memory s = seeds[_uid];
        return (s.exists, s.dataHash, s.isUsed);
    }

    function markUIDUsed(string memory _uid) public {
        require(seeds[_uid].exists, "UID does not exist");
        require(!seeds[_uid].isUsed, "UID already used");
        
        seeds[_uid].isUsed = true;
        emit UIDMarkedUsed(_uid);
    }
}
