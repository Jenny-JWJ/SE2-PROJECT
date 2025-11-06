import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDateInterview1738276034149 implements MigrationInterface {
  name = 'AddDateInterview1738276034149';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "interview" ADD "date" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "interview" DROP COLUMN "date"`);
  }
}
