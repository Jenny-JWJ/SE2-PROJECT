import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserParameters1737032390143 implements MigrationInterface {
  name = 'AddUserParameters1737032390143';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "gender" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "phoneNumber" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "aboutYou" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "address" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "university" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "personalEmail" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "attributes" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "attributes"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "personalEmail"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "university"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "address"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "aboutYou"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "phoneNumber"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "gender"`);
  }
}
