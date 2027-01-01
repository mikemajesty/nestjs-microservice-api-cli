import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseUpdate = (name) => `import { I${dashToPascal(name)}Repository } from '@/core/${name}/repository/${name}';
import type { ILoggerAdapter } from '@/infra/logger';
import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import { ApiNotFoundException } from '@/utils/exception';
import type { IUsecase } from '@/utils/domain/usecase';
import type { InferSchema } from '@/utils/schema';

import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../entity/${name}';

export const ${dashToPascal(name)}UpdateSchema = ${dashToPascal(name)}EntitySchema.omit({
  id: true
}).partial();

export const ${dashToPascal(name)}UpdateParamsSchema = ${dashToPascal(name)}EntitySchema.pick({
  id: true
});

export type ${dashToPascal(name)}UpdateUsecaseArgs = {
  readonly repository: I${dashToPascal(name)}Repository
  readonly logger: ILoggerAdapter
};

@WithErrorOperation()
export class ${dashToPascal(name)}UpdateUsecase implements IUsecase {
  private readonly args: ${dashToPascal(name)}UpdateUsecaseArgs;

  constructor(args: ${dashToPascal(name)}UpdateUsecaseArgs) {
    this.args = args;
  }

  @ValidateSchema(${dashToPascal(name)}UpdateSchema, ${dashToPascal(name)}UpdateParamsSchema)
  async execute(input: ${dashToPascal(name)}UpdateInput, params: ${dashToPascal(name)}UpdateParamsInput): Promise<${dashToPascal(name)}UpdateOutput> {
    const ${snakeToCamel(name)} = await this.args.repository.findById(params.id);

    if (!${snakeToCamel(name)}) {
      throw new ApiNotFoundException();
    }

    ${snakeToCamel(name)}.merge(input);

    await this.args.repository.updateOne({ id: params.id }, ${snakeToCamel(name)}.toData());

    this.args.logger.info({ message: '${snakeToCamel(name)} updated.', metadata: { ${snakeToCamel(name)}: input } });

    const updated = await this.args.repository.findById(${snakeToCamel(name)}.id);

    return updated!.toData();
  }
}

export type ${dashToPascal(name)}UpdateInput = InferSchema<typeof ${dashToPascal(name)}UpdateSchema>;
export type ${dashToPascal(name)}UpdateParamsInput = InferSchema<typeof ${dashToPascal(name)}UpdateParamsSchema>;
export type ${dashToPascal(name)}UpdateOutput = ${dashToPascal(name)}Entity;
`

export {
  getCoreUsecaseUpdate
}