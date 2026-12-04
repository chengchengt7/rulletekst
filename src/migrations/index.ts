import * as migration_20261016_185911 from './20261016_185911';
import * as migration_20261204_175009_final_schema from './20261204_175009_final_schema';

export const migrations = [
  {
    up: migration_20261016_185911.up,
    down: migration_20261016_185911.down,
    name: '20261016_185911',
  },
  {
    up: migration_20261204_175009_final_schema.up,
    down: migration_20261204_175009_final_schema.down,
    name: '20261204_175009_final_schema'
  },
];
