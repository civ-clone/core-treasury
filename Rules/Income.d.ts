import PlayerTreasury from '../PlayerTreasury';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * One part of what a treasury gains each turn, by where it comes from: `income` and `upkeep` for its player's cities, as
 *  a rule set collects them, and a key of its own for anything else, such as a plugin's `agreements`. Less than 0 where
 *  it's paid.
 */
export type IncomePart = {
  source: string;
  value: number;
};
/**
 * What `treasury` gains each turn, as each rule that moves anything into it or out of it counts it, the same way it does
 *  so: each rule's parts are put together (`PlayerTreasury#income`).
 */
export declare class Income extends Rule<
  [treasury: PlayerTreasury],
  IncomePart[]
> {}
export default Income;
