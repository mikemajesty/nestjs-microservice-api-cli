import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseCreate = (name) => `import type { CreatedModel } from '@/infra/repository';
import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import { UUIDUtils } from '@/utils/uuid';
import type { IUsecase } from '@/utils/domain/usecase';
import type { InferSchema } from '@/utils/schema';

import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../entity/${name}';
import { I${dashToPascal(name)}Repository } from '../repository/${name}';

export const ${dashToPascal(name)}CreateSchema = ${dashToPascal(name)}EntitySchema.pick({
  name: true
});

export type ${dashToPascal(name)}CreateUsecaseArgs = {
  readonly repository: I${dashToPascal(name)}Repository
};

@WithErrorOperation()
export class ${dashToPascal(name)}CreateUsecase implements IUsecase {
  private readonly args: ${dashToPascal(name)}CreateUsecaseArgs;

  constructor(args: ${dashToPascal(name)}CreateUsecaseArgs) {
    this.args = args;
  }

  @ValidateSchema(${dashToPascal(name)}CreateSchema)
  async execute(input: ${dashToPascal(name)}CreateInput): Promise<${dashToPascal(name)}CreateOutput> {
    const entity = new ${dashToPascal(name)}Entity({ id: UUIDUtils.v4(), ...input });

    const created = await this.args.repository.create(entity.toData());

    return created;
  }
}

export type ${dashToPascal(name)}CreateInput = InferSchema<typeof ${dashToPascal(name)}CreateSchema>;
export type ${dashToPascal(name)}CreateOutput = CreatedModel;
`

export {
  getCoreUsecaseCreate
}