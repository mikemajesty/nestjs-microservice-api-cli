import { dashToPascal, snakeToCamel } from "../../../textUtils.mjs"

const getCoreUsecaseList = (name) => `import { ${dashToPascal(name)}Entity } from '@/core/${name}/entity/${name}';
import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import { PaginationInput, PaginationOutput, PaginationSchema } from '@/utils/pagination';
import { SearchSchema } from '@/utils/search';
import { SortSchema } from '@/utils/sort';
import type { IUsecase } from '@/utils/domain/usecase';
import { Schema } from '@/utils/schema';

import { I${dashToPascal(name)}Repository } from '../repository/${name}';

export const ${dashToPascal(name)}ListSchema = Schema.intersection(PaginationSchema, SortSchema).and(SearchSchema);

export type ${dashToPascal(name)}ListUsecaseArgs = {
  readonly repository: I${dashToPascal(name)}Repository
};

@WithErrorOperation()
export class ${dashToPascal(name)}ListUsecase implements IUsecase {
  private readonly args: ${dashToPascal(name)}ListUsecaseArgs;

  constructor(args: ${dashToPascal(name)}ListUsecaseArgs) {
    this.args = args;
  }

  @ValidateSchema(${dashToPascal(name)}ListSchema)
  async execute(input: ${dashToPascal(name)}ListInput): Promise<${dashToPascal(name)}ListOutput> {
    return await this.args.repository.paginate(input);
  }
}

export type ${dashToPascal(name)}ListInput = PaginationInput<${dashToPascal(name)}Entity>;
export type ${dashToPascal(name)}ListOutput = PaginationOutput<${dashToPascal(name)}Entity>;
`

export {
  getCoreUsecaseList
}