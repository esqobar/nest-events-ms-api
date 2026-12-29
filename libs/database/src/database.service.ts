import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './schema';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool;
  public db: NodePgDatabase<typeof schema>;

  constructor() {
    const connectionString =
      'postgresql://postgres:postgres@localhost:5432/eventflowapp-db?schema=public';

    this.pool = new Pool({ connectionString });
    this.db = drizzle(this.pool, { schema });

    console.log('Database Connected');
  }

  async onModuleDestroy() {
    await this.pool.end()
  }

  get schema() {
    return schema
  }
}
