# Solidity Storage Layout Simulator

A mini Solidity storage layout simulator in JavaScript.  
Maps variables, structs, arrays, and mappings to Ethereum Virtual Machine (EVM) storage slots, offsets, and sizes.  
Demonstrates how Solidity compiles state variables into Ethereum’s 32-byte word storage model.

## Project Structure

day31-storage-layout/
├── layout.js # Storage layout engine
├── test.js # Example variables to test slot allocation
├── .gitignore # Node/JS ignores
└── README.md # This file

bash
Copy code

## Usage

1. Run the test script:

```bash
node test.js
Output will show each variable’s slot, offset, and size.

Features
Predict storage layout for static types (uint, bool, address, bytes32)

Supports dynamic types: arrays and mappings

Demonstrates compiler packing and slot allocation

Notes
Solidity storage is a key–value database where the compiler assigns each variable a (slot, offset).
Dynamic types store only a base slot; real data lives at keccak(slot + key/index).