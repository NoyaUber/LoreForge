/**
 * Core LoreForge application class
 * Manages worlds, entities, and lore data
 */

export interface World {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Entity {
  id: string;
  worldId: string;
  name: string;
  type: 'character' | 'location' | 'item' | 'organization' | 'event' | 'custom';
  description: string;
  attributes: Record<string, unknown>;
  relations: Relation[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Relation {
  targetId: string;
  type: string;
  bidirectional: boolean;
}

export class LoreForge {
  private worlds: Map<string, World> = new Map();
  private entities: Map<string, Entity> = new Map();

  // World management
  createWorld(name: string, description: string = ''): World {
    const world: World = {
      id: crypto.randomUUID(),
      name,
      description,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.worlds.set(world.id, world);
    return world;
  }

  getWorld(id: string): World | undefined {
    return this.worlds.get(id);
  }

  listWorlds(): World[] {
    return Array.from(this.worlds.values());
  }

  updateWorld(id: string, updates: Partial<World>): World | undefined {
    const world = this.worlds.get(id);
    if (!world) return undefined;
    const updated = { ...world, ...updates, updatedAt: new Date() };
    this.worlds.set(id, updated);
    return updated;
  }

  deleteWorld(id: string): boolean {
    // Also delete all entities in this world
    for (const [entityId, entity] of this.entities) {
      if (entity.worldId === id) {
        this.entities.delete(entityId);
      }
    }
    return this.worlds.delete(id);
  }

  // Entity management
  createEntity(worldId: string, name: string, type: Entity['type'], description: string = ''): Entity | undefined {
    const world = this.worlds.get(worldId);
    if (!world) return undefined;

    const entity: Entity = {
      id: crypto.randomUUID(),
      worldId,
      name,
      type,
      description,
      attributes: {},
      relations: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.entities.set(entity.id, entity);
    return entity;
  }

  getEntity(id: string): Entity | undefined {
    return this.entities.get(id);
  }

  listEntities(worldId?: string): Entity[] {
    const all = Array.from(this.entities.values());
    return worldId ? all.filter(e => e.worldId === worldId) : all;
  }

  updateEntity(id: string, updates: Partial<Entity>): Entity | undefined {
    const entity = this.entities.get(id);
    if (!entity) return undefined;
    const updated = { ...entity, ...updates, updatedAt: new Date() };
    this.entities.set(id, updated);
    return updated;
  }

  deleteEntity(id: string): boolean {
    return this.entities.delete(id);
  }

  // Relations
  addRelation(entityId: string, targetId: string, type: string, bidirectional: boolean = false): boolean {
    const entity = this.entities.get(entityId);
    const target = this.entities.get(targetId);
    if (!entity || !target) return false;

    entity.relations.push({ targetId, type, bidirectional });
    entity.updatedAt = new Date();

    if (bidirectional) {
      target.relations.push({ targetId: entityId, type, bidirectional: true });
      target.updatedAt = new Date();
    }
    return true;
  }

  // Persistence (placeholder for Phase 1)
  async saveToFile(path: string): Promise<void> {
    const data = {
      worlds: Array.from(this.worlds.values()),
      entities: Array.from(this.entities.values()),
    };
    // TODO: Implement file I/O with Node.js fs
    console.log(`[Persistence] Would save to ${path}:`, data);
  }

  async loadFromFile(path: string): Promise<void> {
    // TODO: Implement file I/O with Node.js fs
    console.log(`[Persistence] Would load from ${path}`);
  }
}
