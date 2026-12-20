"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdditionalData = void 0;
const AdditionalData_1 = require("@civ-clone/core-data-object/AdditionalData");
const PlayerTreasury_1 = require("../PlayerTreasury");
// Worked out as it's sent, so a page has the same figure as the rules, and nothing of it is saved.
const getAdditionalData = () => [
    new AdditionalData_1.default(PlayerTreasury_1.default, 'income', (treasury) => treasury.income()),
];
exports.getAdditionalData = getAdditionalData;
exports.default = exports.getAdditionalData;
//# sourceMappingURL=income.js.map