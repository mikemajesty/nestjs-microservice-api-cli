import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseGetById = (name) => `import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '@/core/${name}/entity/${name}';
import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import { ApiNotFoundException } from '@/utils/exception';
import type { IUsecase } from '@/utils/domain/usecase';
import type { InferSchema } from '@/utils/schema';

import { I${dashToPascal(name)}Repository } from '../repository/${name}';

export const ${dashToPascal(name)}GetByIdSchema = ${dashToPascal(name)}EntitySchema.pick({
  id: true
});

export type ${dashToPascal(name)}GetByIdUsecaseArgs = {
  readonly repository: I${dashToPascal(name)}Repository
};

@WithErrorOperation()
export class ${dashToPascal(name)}GetByIdUsecase implements IUsecase {
  private readonly args: ${dashToPascal(name)}GetByIdUsecaseArgs;

  constructor(args: ${dashToPascal(name)}GetByIdUsecaseArgs) {
    this.args = args;
  }

  @ValidateSchema(${dashToPascal(name)}GetByIdSchema)
  async execute({ id }: ${dashToPascal(name)}GetByIdInput): Promise<${dashToPascal(name)}GetByIdOutput> {
    const ${snakeToCamel(name)} = await this.args.repository.findById(id);

    if (!${snakeToCamel(name)}) {
      throw new ApiNotFoundException();
    }

    return ${snakeToCamel(name)}.toData();
  }
}

export type ${dashToPascal(name)}GetByIdInput = InferSchema<typeof ${dashToPascal(name)}GetByIdSchema>;
export type ${dashToPascal(name)}GetByIdOutput = ${dashToPascal(name)}Entity;
`

export {
  getCoreUsecaseGetById
}