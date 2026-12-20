import AdditionalData from '@civ-clone/core-data-object/AdditionalData';
import PlayerTreasury from '../PlayerTreasury';

// Worked out as it's sent, so a page has the same figure as the rules, and nothing of it is saved.
export const getAdditionalData = () => [
  new AdditionalData(PlayerTreasury, 'income', (treasury: PlayerTreasury) =>
    treasury.income()
  ),
];

export default getAdditionalData;
