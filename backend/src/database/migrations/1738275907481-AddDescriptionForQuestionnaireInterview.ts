import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDescriptionForQuestionnaireInterview1738275907481
  implements MigrationInterface
{
  name = 'AddDescriptionForQuestionnaireInterview1738275907481';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "interview" ADD "description" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD "date" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD "description" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "questionnaire" DROP COLUMN "description"`,
    );
    await queryRunner.query(`ALTER TABLE "questionnaire" DROP COLUMN "date"`);
    await queryRunner.query(
      `ALTER TABLE "interview" DROP COLUMN "description"`,
    );
  }
}
