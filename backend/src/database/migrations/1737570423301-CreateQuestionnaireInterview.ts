import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateQuestionnaireInterview1737570423301
  implements MigrationInterface
{
  name = 'CreateQuestionnaireInterview1737570423301';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "questionnaire" ADD "passed" boolean`);
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD "link" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD "name" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD "applicationId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "interview" ADD "link" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "interview" ADD "title" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "interview" ADD "passed" boolean`);
    await queryRunner.query(
      `ALTER TABLE "interview" ADD "location" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "interview" ADD "applicationId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "questionnaire" ADD CONSTRAINT "FK_67f1daf9dd51dad707f1a662777" FOREIGN KEY ("applicationId") REFERENCES "application"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "interview" ADD CONSTRAINT "FK_35c375805d4e8809adf67f635bb" FOREIGN KEY ("applicationId") REFERENCES "application"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "interview" DROP CONSTRAINT "FK_35c375805d4e8809adf67f635bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "questionnaire" DROP CONSTRAINT "FK_67f1daf9dd51dad707f1a662777"`,
    );
    await queryRunner.query(
      `ALTER TABLE "interview" DROP COLUMN "applicationId"`,
    );
    await queryRunner.query(`ALTER TABLE "interview" DROP COLUMN "location"`);
    await queryRunner.query(`ALTER TABLE "interview" DROP COLUMN "passed"`);
    await queryRunner.query(`ALTER TABLE "interview" DROP COLUMN "title"`);
    await queryRunner.query(`ALTER TABLE "interview" DROP COLUMN "link"`);
    await queryRunner.query(
      `ALTER TABLE "questionnaire" DROP COLUMN "applicationId"`,
    );
    await queryRunner.query(`ALTER TABLE "questionnaire" DROP COLUMN "name"`);
    await queryRunner.query(`ALTER TABLE "questionnaire" DROP COLUMN "link"`);
    await queryRunner.query(`ALTER TABLE "questionnaire" DROP COLUMN "passed"`);
  }
}
