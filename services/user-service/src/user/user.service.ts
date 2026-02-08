import { Inject, Injectable } from '@nestjs/common';
import { userProfiles } from '../db/schema/user_profiles.schema';

@Injectable()
export class UserService {
  constructor(
    @Inject('DRIZZLE_DB') private readonly db: any,
  ) {}

  findAll() {
    return this.db.select().from(userProfiles);
  }
}
