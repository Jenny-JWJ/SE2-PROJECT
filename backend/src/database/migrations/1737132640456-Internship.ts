import { MigrationInterface, QueryRunner } from 'typeorm';

export class Internship1737132640456 implements MigrationInterface {
  name = 'Internship1737132640456';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "internship" ("optionalSkills" character varying, "requiredSkills" character varying NOT NULL, "endDate" character varying NOT NULL, "startDate" character varying NOT NULL, "duration" character varying NOT NULL, "salary" character varying NOT NULL, "type" character varying NOT NULL, "description" character varying NOT NULL, "title" character varying NOT NULL, "id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "companyId" integer NOT NULL, CONSTRAINT "PK_dd14a64bcc5e8b5843a2764915a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "internship" ADD CONSTRAINT "FK_2581704f4ca980f8e518012f813" FOREIGN KEY ("companyId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "internship" DROP CONSTRAINT "FK_2581704f4ca980f8e518012f813"`,
    );
    await queryRunner.query(`DROP TABLE "internship"`);
  }
}
