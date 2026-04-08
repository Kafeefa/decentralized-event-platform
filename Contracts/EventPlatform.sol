// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract EventPlatform {

    struct Event {
        uint id;
        string name;
        uint date;
        address organizer;
    }

    uint public eventCount = 0;
    mapping(uint => Event) public events;

    function createEvent(string memory _name, uint _date) public {
        eventCount++;
        events[eventCount] = Event(eventCount, _name, _date, msg.sender);
    }
}