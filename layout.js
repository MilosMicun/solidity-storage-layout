// Solidity → Storage Layout Simulator

const TYPES = {
  uint256: { size: 32, dynamic: false },
  uint128: { size: 16, dynamic: false },
  bool: { size: 1, dynamic: false },
  address: { size: 20, dynamic: false },
  bytes32: { size: 32, dynamic: false },
};

function allocateLayout(vars) {
  let slot = 0;
  let offset = 0;
  const result = [];

  for (const v of vars) {
    // dynamic types: arrays & mappings
    if (v.dynamic) {
      result.push({
        name: v.name,
        type: v.type,
        slot,
        offset: 0,
        size: 32,
        note: "hash-based storage (keccak)",
      });

      slot++;
      offset = 0;
      continue;
    }

    const size = TYPES[v.type].size;

    // move to next slot if it doesn't fit
    if (offset + size > 32) {
      slot++;
      offset = 0;
    }

    result.push({
      name: v.name,
      type: v.type,
      slot,
      offset,
      size,
    });

    offset += size;

    // slot fully consumed
    if (offset === 32) {
      slot++;
      offset = 0;
    }
  }

  return result;
}

module.exports = { allocateLayout };
