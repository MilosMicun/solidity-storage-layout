const { allocateLayout } = require("./layout");

const vars = [
  { name: "a", type: "uint256" },
  { name: "arr", type: "uint256[]", dynamic: true },
  { name: "balances", type: "mapping(address=>uint256)", dynamic: true },
  { name: "b", type: "bool" },
  { name: "c", type: "uint128" },
  { name: "d", type: "address" },
];

console.log(allocateLayout(vars));
