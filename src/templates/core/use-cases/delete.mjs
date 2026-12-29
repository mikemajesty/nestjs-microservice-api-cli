import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseDelete = (name) => `import { I${dashToPascal(name)}Repository } from '@/core/${name}/repository/${name}';
import { ValidateSchema } from '@/utils/decorators';
import { ApiNotFoundException } from '@/utils/exception';
import { IUsecase } from '@/utils/domain/usecase';
import { InferSchema } from '@/utils/schema';

import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../entity/${name}';

export const ${dashToPascal(name)}DeleteSchema = ${dashToPascal(name)}EntitySchema.pick({
  id: true
});

export class ${dashToPascal(name)}DeleteUsecase implements IUsecase {
  constructor(private readonly ${snakeToCamel(name)}Repository: I${dashToPascal(name)}Repository) {}

  @ValidateSchema(${dashToPascal(name)}DeleteSchema)
  async execute({ id }: ${dashToPascal(name)}DeleteInput): Promise<${dashToPascal(name)}DeleteOutput> {
    const ${snakeToCamel(name)} = await this.${snakeToCamel(name)}Repository.findById(id);

    if (!${snakeToCamel(name)}) {
      throw new ApiNotFoundException();
    }

    ${snakeToCamel(name)}.deactivate();

    await this.${snakeToCamel(name)}Repository.updateOne({ id: ${snakeToCamel(name)}.id }, ${snakeToCamel(name)}.toData());

    return ${snakeToCamel(name)}.toData();
  }
}

export type ${dashToPascal(name)}DeleteInput = InferSchema<typeof ${dashToPascal(name)}DeleteSchema>;
export type ${dashToPascal(name)}DeleteOutput = ${dashToPascal(name)}Entity;
`

export {
  getCoreUsecaseDelete
}