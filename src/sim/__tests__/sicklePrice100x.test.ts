import { describe, expect, it, vi } from 'vitest';
import {
  CATALOG,
  COMPOST_SHORTAGE_BUYOUT_SICKLE,
  computeBalancedSeedCost,
  FARM_CROPS,
  getCatalogItem,
  PASTURE_ANIMALS,
  SICKLE_PURCHASE_PRICE_MULTIPLIER,
  SOIL_TIERS,
} from '../../data/catalog';
import {
  EXTRA_MOVES_GOLD_COST,
  getExtraMovesGoldCost,
  MATCH3_BOOSTERS,
  REFILL_HEARTS_GOLD_COST,
} from '../../data/match3Levels';
import { MagicalAudio } from '../../engine/audio';
import { RunicBlockPuzzleEngine } from '../blocksEngine';
import { CaroGameEngine } from '../caroEngine';
import { WizardChessEngine } from '../chessEngine';
import { DOBBY_HIRE_12H_SICKLE, DOBBY_HIRE_6H_SICKLE } from '../dobbyHelperEngine';
import { FishShooterEngine } from '../fishShooterEngine';
import { GARDEN_GEAR_CATALOG } from '../growGardenEngine';
import { getNextToolUpgradeRecipe } from '../harvestMoonEngine';
import { WORKSHOP_EXTRA_SLOT_COSTS } from '../hayDayFarming';
import { MasterJigsawEngine } from '../jigsawEngine';
import { MinesweeperEngine } from '../minesweeperEngine';
import { CreatureOnetEngine } from '../onetEngine';
import { FISHING_BAIT_RECIPES } from '../riverFishingEngine';
import { FARM_HELPER_SICKLE_COST } from '../roadsideStandAndEvents';
import { ParkSimulation } from '../simulation';
import { CREATURE_TRAIN_SICKLE_COST } from '../simulationCreatures';
import { PHOENIX_FORGE_GOLD_COST } from '../simulationData';
import { STAFF_HIRE_BASE_COSTS } from '../simulationVillagers';
import { SudokuPuzzleEngine } from '../sudokuEngine';
import { yuleAssetPrice } from '../yuleEvent';

function createMockAudio(): MagicalAudio {
  return new Proxy(
    {},
    {
      get: (_target, prop) => (prop === 'enabled' || prop === 'bgmEnabled' ? true : vi.fn()),
    }
  ) as unknown as MagicalAudio;
}

describe('100x Sickle Purchase Price Scaling (Farm + Shops + Upgrades + All Minigames)', () => {
  it('scales farm catalog items, seeds, pasture animals, and soil upgrades by exactly 100x without inflating build times or sell values', () => {
    expect(SICKLE_PURCHASE_PRICE_MULTIPLIER).toBe(100);

    // Core catalog items
    expect(getCatalogItem('path_cobble')!.cost).toBe(500);
    expect(getCatalogItem('path_wood_pier')!.cost).toBe(1_500);
    expect(getCatalogItem('farmland_plot')!.cost).toBe(3_000);
    expect(getCatalogItem('burrow_animal_pasture')!.cost).toBe(4_500);
    expect(getCatalogItem('burrow_flower_garden')!.cost).toBe(5_500);
    expect(getCatalogItem('marble_bench')!.cost).toBe(2_800);

    // Build duration must stay uninflated
    expect(getCatalogItem('farmland_plot')!.buildDurationSec).toBe(0);
    expect(getCatalogItem('arthur_ford_shed')!.buildDurationSec).toBe(7680);

    // All paid catalog items are exact 100x multiples (>= 300 Sickle)
    for (const item of CATALOG) {
      if (item.cost > 0) {
        expect(item.cost).toBeGreaterThanOrEqual(300);
        expect(item.cost % 100).toBe(0);
      }
    }

    // Seeds scaled 100x, sellValue preserved
    expect(FARM_CROPS.ottery_wheat.sellValue).toBe(3);
    expect(FARM_CROPS.ottery_wheat.seedCost).toBe(
      computeBalancedSeedCost(FARM_CROPS.ottery_wheat.sellValue, FARM_CROPS.ottery_wheat.yieldQty) *
        100
    );
    for (const crop of Object.values(FARM_CROPS)) {
      expect(crop.seedCost).toBe(computeBalancedSeedCost(crop.sellValue, crop.yieldQty) * 100);
      expect(crop.seedCost).toBeGreaterThanOrEqual(100);
    }

    // Pasture animals scaled 100x, sellValue preserved
    expect(PASTURE_ANIMALS.burrow_hen.cost).toBeGreaterThanOrEqual(1_000);
    for (const animal of Object.values(PASTURE_ANIMALS)) {
      expect(animal.cost).toBeGreaterThanOrEqual(1_000);
    }

    // Soil upgrades & compost buyout scaled 100x
    expect(SOIL_TIERS[2].upgradeSickle).toBe(8_500);
    expect(SOIL_TIERS[3].upgradeSickle).toBe(18_000);
    expect(SOIL_TIERS[4].upgradeSickle).toBe(32_000);
    expect(SOIL_TIERS[5].upgradeSickle).toBe(52_000);
    expect(COMPOST_SHORTAGE_BUYOUT_SICKLE).toBe(3_500);
  });

  it('scales upgrades, helpers, staff, crafting, fishing bait, Grow a Garden gear, Harvest Moon forge, and Yule unlock floor by 100x', () => {
    // Barn upgrade & extra workshop slots
    const sim = new ParkSimulation(createMockAudio());
    const barnInfo = sim.getBarnUpgradeCostInfo();
    expect(barnInfo.baseGoldCost).toBe(25_000);
    expect(barnInfo.plugShortageBuyout).toBe(12_000);
    expect(WORKSHOP_EXTRA_SLOT_COSTS).toEqual([12_000, 24_000, 42_000]);

    // Helpers, Dobby, Phoenix Forge, Staff, Creature training
    expect(FARM_HELPER_SICKLE_COST).toBe(12_000);
    expect(DOBBY_HIRE_6H_SICKLE).toBe(18_000);
    expect(DOBBY_HIRE_12H_SICKLE).toBe(32_000);
    expect(PHOENIX_FORGE_GOLD_COST).toBe(18_000);
    expect(CREATURE_TRAIN_SICKLE_COST).toBe(2_000);
    expect(STAFF_HIRE_BASE_COSTS).toEqual({
      caretaker: 9_000,
      artificer: 14_000,
      magizoologist: 22_000,
      auror: 32_000,
      house_elf: 48_000,
    });

    // Fishing bait recipes
    expect(FISHING_BAIT_RECIPES.wheat_bait.costSickle).toBe(1_500);
    expect(FISHING_BAIT_RECIPES.herbal_bait.costSickle).toBe(3_500);
    expect(FISHING_BAIT_RECIPES.starlight_bait.costSickle).toBe(7_500);

    // Grow a Garden gear shop
    expect(GARDEN_GEAR_CATALOG.sprinkler_basic.costSickle).toBe(14_000);
    expect(GARDEN_GEAR_CATALOG.sprinkler_silver.costSickle).toBe(32_000);
    expect(GARDEN_GEAR_CATALOG.sprinkler_master.costSickle).toBe(78_000);
    expect(GARDEN_GEAR_CATALOG.lightning_rod.costSickle).toBe(46_000);
    expect(GARDEN_GEAR_CATALOG.star_caller.costSickle).toBe(68_000);
    expect(GARDEN_GEAR_CATALOG.harvest_trowel.costSickle).toBe(9_500);
    expect(GARDEN_GEAR_CATALOG.favorite_lock.costSickle).toBe(6_000);

    // Harvest Moon 6-tier tool forge
    expect(getNextToolUpgradeRecipe(0)?.sickleCost).toBe(18_000);
    expect(getNextToolUpgradeRecipe(1)?.sickleCost).toBe(42_000);
    expect(getNextToolUpgradeRecipe(2)?.sickleCost).toBe(88_000);
    expect(getNextToolUpgradeRecipe(3)?.sickleCost).toBe(165_000);
    expect(getNextToolUpgradeRecipe(5)?.sickleCost).toBe(220_000);

    // Yule event unlock price floor (>= 2_000_000)
    const sampleYule = CATALOG.find((c) => c.id.startsWith('yule_'))!;
    expect(yuleAssetPrice(sampleYule.id)).toBeGreaterThanOrEqual(2_000_000);
  });

  it('scales every minigame Sickle purchase cost by 100x (Match-3 + all 8 Puzzle Arcade engines)', () => {
    // Match-3 boosters, extra moves, heart refill
    expect(EXTRA_MOVES_GOLD_COST).toBe(12_000);
    expect(REFILL_HEARTS_GOLD_COST).toBe(15_000);
    expect(getExtraMovesGoldCost(1)).toBe(12_000);
    expect(getExtraMovesGoldCost(777)).toBe(57_600);
    expect(getExtraMovesGoldCost(2000)).toBe(68_000);
    expect(MATCH3_BOOSTERS.find((b) => b.id === 'reparo_hammer')?.goldCost).toBe(6_500);
    expect(MATCH3_BOOSTERS.find((b) => b.id === 'row_col_cannon')?.goldCost).toBe(9_500);
    expect(MATCH3_BOOSTERS.find((b) => b.id === 'alohomora_shuffle')?.goldCost).toBe(5_500);

    // Sudoku
    const sudoku1 = new SudokuPuzzleEngine(1);
    expect(sudoku1.hintGoldCost).toBe(12_000);
    const sudoku777 = new SudokuPuzzleEngine(777);
    expect(sudoku777.hintGoldCost).toBe(31_400);
    const sudoku900 = new SudokuPuzzleEngine(900);
    expect(sudoku900.hintGoldCost).toBe(32_000);

    // Minesweeper
    const mine = new MinesweeperEngine(1);
    expect(mine.hintGoldCost).toBe(4_500);

    // Fish Shooter
    const fish = new FishShooterEngine(1);
    expect(fish.skillGoldCost).toBe(5_500);

    // Creature Onet
    const onet1 = new CreatureOnetEngine(1);
    expect(onet1.hintGoldCost).toBe(4_500);
    expect(onet1.shuffleGoldCost).toBe(5_500);
    const onet777 = new CreatureOnetEngine(777);
    expect(onet777.hintGoldCost).toBe(15_600);
    expect(onet777.shuffleGoldCost).toBe(16_600);
    const onetCap = new CreatureOnetEngine(2000);
    expect(onetCap.hintGoldCost).toBe(19_000);
    expect(onetCap.shuffleGoldCost).toBe(21_000);

    // Master Jigsaw
    const jigsaw1 = new MasterJigsawEngine(1);
    expect(jigsaw1.hintGoldCost).toBe(4_500);
    const jigsawBig = new MasterJigsawEngine(777);
    expect(jigsawBig.hintGoldCost).toBe(jigsawBig.totalPieces >= 500 ? 6_500 : 4_500);

    // Caro
    const caro1 = new CaroGameEngine(1);
    expect(caro1.hintGoldCost).toBe(9_000);
    expect(caro1.undoGoldCost).toBe(6_500);
    const caro777 = new CaroGameEngine(777);
    expect(caro777.hintGoldCost).toBe(24_500);
    expect(caro777.undoGoldCost).toBe(17_600);
    const caroCap = new CaroGameEngine(2000);
    expect(caroCap.hintGoldCost).toBe(26_000);
    expect(caroCap.undoGoldCost).toBe(22_000);

    // Runic Blocks
    const blocks1 = new RunicBlockPuzzleEngine(1);
    expect(blocks1.assistGoldCost).toBe(8_500);
    const blocks777 = new RunicBlockPuzzleEngine(777);
    expect(blocks777.assistGoldCost).toBe(21_400);
    const blocksCap = new RunicBlockPuzzleEngine(2000);
    expect(blocksCap.assistGoldCost).toBe(26_000);

    // Wizard Chess
    const chess1 = new WizardChessEngine(1);
    expect(chess1.assistGoldCost).toBe(11_000);
    expect(chess1.undoGoldCost).toBe(6_500);
    const chess777 = new WizardChessEngine(777);
    expect(chess777.assistGoldCost).toBe(26_500);
    expect(chess777.undoGoldCost).toBe(17_600);
    const chessCap = new WizardChessEngine(2000);
    expect(chessCap.assistGoldCost).toBe(28_000);
    expect(chessCap.undoGoldCost).toBe(22_000);
  });
});
