import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStudentApplicationRelation1737210076468
  implements MigrationInterface
{
  name = 'CreateStudentApplicationRelation1737210076468';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "application" ADD "studentId" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "application" ADD CONSTRAINT "FK_8bd9711f01c7ba0d0a26710f23b" FOREIGN KEY ("studentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "application" DROP CONSTRAINT "FK_8bd9711f01c7ba0d0a26710f23b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "application" DROP COLUMN "studentId"`,
    );
  }
}
