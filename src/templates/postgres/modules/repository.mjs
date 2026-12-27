import { dashToPascal } from "../../../textUtils.mjs"

const getModuleRepository = (name) => `import { Injectable } from '@nestjs/common';

import { ${dashToPascal(name)}Entity } from '@/core/${name}/entity/${name}';
import { I${dashToPascal(name)}Repository } from '@/core/${name}/repository/${name}';
import { ${dashToPascal(name)}ListInput, ${dashToPascal(name)}ListOutput } from '@/core/${name}/use-cases/${name}-list';
import { ${dashToPascal(name)}PostgresModel, ${dashToPascal(name)}PostgresModelRepository } from '@/infra/database/postgres/schemas/${name}';
import { PostgresRepository } from '@/infra/repository/postgres/repository';
import { SearchTypeEnum, TransformSort, TransformTypeormSearch } from '@/utils/decorators';

@Injectable()
export class ${dashToPascal(name)}Repository extends PostgresRepository<${dashToPascal(name)}PostgresModel, ${dashToPascal(name)}Entity> implements I${dashToPascal(name)}Repository {
  constructor(readonly repository: ${dashToPascal(name)}PostgresModelRepository) {
    super(repository, ${dashToPascal(name)}Entity);
  }

  @TransformSort<${dashToPascal(name)}Entity>({ name: 'name' }, { name: 'createdAt' })
  @TransformTypeormSearch<${dashToPascal(name)}Entity>([{ name: 'name', type: SearchTypeEnum.like }])
  async paginate(input: ${dashToPascal(name)}ListInput): Promise<${dashToPascal(name)}ListOutput> {
    return this.applyPagination(input);
  }
}

`

export {
  getModuleRepository
}