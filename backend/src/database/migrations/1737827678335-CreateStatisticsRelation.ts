import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStatisticsRelation1737827678335
  implements MigrationInterface
{
  name = 'CreateStatisticsRelation1737827678335';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" ADD "image" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "image"`);
  }
}
