import { dashToPascal } from '../../../textUtils.mjs'

const getModuleRepository = (name) => `import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { ${dashToPascal(name)}Entity } from '@/core/${name}/entity/${name}';
import { I${dashToPascal(name)}Repository } from '@/core/${name}/repository/${name}';
import { ${dashToPascal(name)}ListInput, ${dashToPascal(name)}ListOutput } from '@/core/${name}/use-cases/${name}-list';
import { ${dashToPascal(name)}Mongo, ${dashToPascal(name)}MongoModel, ${dashToPascal(name)}MongoModelRepository } from '@/infra/database/mongo/schemas/${name}';
import { MongoRepository } from '@/infra/repository/mongo';
import { SearchTypeEnum, TransformMongooseSearch, TransformSort } from '@/utils/decorators';

export type ${dashToPascal(name)}RepositoryArgs = {
  readonly repository: ${dashToPascal(name)}MongoModelRepository
}

@Injectable()
export class ${dashToPascal(name)}Repository extends MongoRepository<${dashToPascal(name)}MongoModel, ${dashToPascal(name)}Entity> implements I${dashToPascal(name)}Repository {
  constructor(args: ${dashToPascal(name)}RepositoryArgs) {
    super({ repository: args.repository, entity: ${dashToPascal(name)}Entity });
  }

  @TransformSort<${dashToPascal(name)}Entity>({ name: 'createdAt' }, { name: 'name' })
  @TransformMongooseSearch<${dashToPascal(name)}Entity>([{ name: 'name', type: SearchTypeEnum.like }])
  async paginate(input: ${dashToPascal(name)}ListInput): Promise<${dashToPascal(name)}ListOutput> {
    return this.applyPagination(input);
  }
}
`

export {
  getModuleRepository
}