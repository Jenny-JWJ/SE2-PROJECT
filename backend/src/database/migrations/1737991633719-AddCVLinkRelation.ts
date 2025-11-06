import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCVLinkRelation1737991633719 implements MigrationInterface {
  name = 'AddCVLinkRelation1737991633719';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "cv_link" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "user" ADD "cv" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "cv"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "cv_link"`);
  }
}
