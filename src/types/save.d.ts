export type Blueprint = {
  id: string;
  name: string;
  createdAt: string; // ISO
  data: Record<string, unknown>;
};

export type SaveV1 = {
  saveVersion: 1;
  playerId: string;
  blueprints: Blueprint[];
  progression: { level: number };
};

export type SaveV2 = {
  saveVersion: 2;
  playerId: string;
  blueprints: Blueprint[];
  progression: { level: number };
  lastSavedAt: string; // new in v2
};

export type SaveAny = SaveV1 | SaveV2;
