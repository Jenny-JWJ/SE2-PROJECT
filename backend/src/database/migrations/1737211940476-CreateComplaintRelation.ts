import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateComplaintRelation1737211940476
  implements MigrationInterface
{
  name = 'CreateComplaintRelation1737211940476';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "complaint" ("description" character varying, "id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "applicationId" uuid, CONSTRAINT "PK_a9c8dbc2ab4988edcc2ff0a7337" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "complaint" ADD CONSTRAINT "FK_eff95a46b6486978a8e7f466901" FOREIGN KEY ("applicationId") REFERENCES "application"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "complaint" DROP CONSTRAINT "FK_eff95a46b6486978a8e7f466901"`,
    );
    await queryRunner.query(`DROP TABLE "complaint"`);
  }
}
