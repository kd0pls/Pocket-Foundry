import Dexie, { Table } from 'dexie';
import type { Blueprint } from '../types/save';

export interface PlayerRow {
  id?: number;
  playerId: string;
  saveVersion: number;
  payload: any;
}

export class PFDB extends Dexie {
  players!: Table<PlayerRow, number>;
  progression!: Table<any, number>;
  blueprints!: Table<Blueprint, number>;
  meta!: Table<any, string>;

  constructor() {
    super('PocketFoundryDB');
    this.version(1).stores({
      players: '++id,playerId,saveVersion',
      progression: '++id',
      blueprints: '++id,name',
      meta: '&key'
    });
  }
}

export const db = new PFDB();
