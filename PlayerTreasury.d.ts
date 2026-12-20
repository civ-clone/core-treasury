import { CityBuildRegistry } from '@civ-clone/core-city-build/CityBuildRegistry';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import City from '@civ-clone/core-city/City';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import DataObject from '@civ-clone/core-data-object/DataObject';
import Player from '@civ-clone/core-player/Player';
import SpendCost from './SpendCost';
import Yield from '@civ-clone/core-yield/Yield';
import { IncomePart } from './Rules/Income';
export interface IPlayerTreasury {
  add(value: Yield | number, provider: string): void;
  buy(city: City): void;
  income(): IncomePart[];
  perTurn(): number;
  cost(city: City): SpendCost[];
  player(): Player;
  saleValue(cityImprovement: CityImprovement): SpendCost[];
  sell(cityImprovement: CityImprovement): void;
  set(value: Yield | number, provider: string): void;
  subtract(value: Yield | number, provider: string): void;
  yield(): typeof Yield;
}
export declare class PlayerTreasury
  extends DataObject
  implements IPlayerTreasury
{
  static readonly transient: string[];
  private _cityBuildRegistry;
  private _player;
  private _ruleRegistry;
  private _value;
  private _yield;
  constructor(
    player: Player,
    YieldType: typeof Yield,
    cityBuildRegistry?: CityBuildRegistry,
    ruleRegistry?: RuleRegistry
  );
  add(value: Yield | number): void;
  buy(city: City): void;
  cost(city: City): SpendCost[];
  /** What it gains each turn, by where that comes from (`Income`): what is paid out is less than 0. */
  income(): IncomePart[];
  /** What it gains each turn in all, as its rules count it (`Income`). */
  perTurn(): number;
  player(): Player;
  saleValue(cityImprovement: CityImprovement): SpendCost[];
  sell(cityImprovement: CityImprovement): void;
  set(value: Yield | number): void;
  subtract(value: Yield | number): void;
  value(): number;
  yield(): typeof Yield;
}
export default PlayerTreasury;
