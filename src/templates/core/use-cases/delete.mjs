import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseDelete = (name) => `import { I${dashToPascal(name)}Repository } from '@/core/${name}/repository/${name}';
import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import { ApiNotFoundException } from '@/utils/exception';
import type { IUsecase } from '@/utils/domain/usecase';
import type { InferSchema } from '@/utils/schema';

import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../entity/${name}';

export const ${dashToPascal(name)}DeleteSchema = ${dashToPascal(name)}EntitySchema.pick({
  id: true
});

export type ${dashToPascal(name)}DeleteUsecaseArgs = {
  readonly repository: I${dashToPascal(name)}Repository
};

@WithErrorOperation()
export class ${dashToPascal(name)}DeleteUsecase implements IUsecase {
  private readonly args: ${dashToPascal(name)}DeleteUsecaseArgs;

  constructor(args: ${dashToPascal(name)}DeleteUsecaseArgs) {
    this.args = args;
  }

  @ValidateSchema(${dashToPascal(name)}DeleteSchema)
  async execute({ id }: ${dashToPascal(name)}DeleteInput): Promise<${dashToPascal(name)}DeleteOutput> {
    const ${snakeToCamel(name)} = await this.args.repository.findById(id);

    if (!${snakeToCamel(name)}) {
      throw new ApiNotFoundException();
    }

    ${snakeToCamel(name)}.deactivate();

    await this.args.repository.updateOne({ id: ${snakeToCamel(name)}.id }, ${snakeToCamel(name)}.toData());

    return ${snakeToCamel(name)}.toData();
  }
}

export type ${dashToPascal(name)}DeleteInput = InferSchema<typeof ${dashToPascal(name)}DeleteSchema>;
export type ${dashToPascal(name)}DeleteOutput = ${dashToPascal(name)}Entity;
`

export {
  getCoreUsecaseDelete
}