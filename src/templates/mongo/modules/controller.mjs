import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

const getModuleController = (name) => `import { Controller, Delete, Get, HttpCode, Post, Put, Req, Version } from '@nestjs/common';

import { ${dashToPascal(name)}CreateInput, ${dashToPascal(name)}CreateOutput } from '@/core/${name}/use-cases/${name}-create';
import { ${dashToPascal(name)}DeleteInput, ${dashToPascal(name)}DeleteOutput } from '@/core/${name}/use-cases/${name}-delete';
import { ${dashToPascal(name)}GetByIdInput, ${dashToPascal(name)}GetByIdOutput } from '@/core/${name}/use-cases/${name}-get-by-id';
import { ${dashToPascal(name)}ListInput, ${dashToPascal(name)}ListOutput } from '@/core/${name}/use-cases/${name}-list';
import { ${dashToPascal(name)}UpdateInput, ${dashToPascal(name)}UpdateOutput } from '@/core/${name}/use-cases/${name}-update';
import { Permission } from '@/utils/decorators';
import { ApiRequest } from '@/utils/request';
import { SearchHttpSchema } from '@/utils/search';
import { SortHttpSchema } from '@/utils/sort';

import { I${dashToPascal(name)}Create, I${dashToPascal(name)}Delete, I${dashToPascal(name)}GetById, I${dashToPascal(name)}List, I${dashToPascal(name)}Update } from './interfaces';

@Controller('${pluralize(name)}')
export class ${dashToPascal(name)}Controller {
  constructor(
    private readonly createUsecase: I${dashToPascal(name)}Create,
    private readonly updateUsecase: I${dashToPascal(name)}Update,
    private readonly getByIdUsecase: I${dashToPascal(name)}GetById,
    private readonly listUsecase: I${dashToPascal(name)}List,
    private readonly deleteUsecase: I${dashToPascal(name)}Delete
  ) {}

  @Post()
  @Version('1')
  @Permission('${name}:create')
  @HttpCode(201)
  async create(@Req() { body }: ApiRequest): Promise<${dashToPascal(name)}CreateOutput> {
    return await this.createUsecase.execute(body as ${dashToPascal(name)}CreateInput);
  }

  @Put(':id')
  @Version('1')
  @Permission('${name}:update')
  async update(@Req() { body, params }: ApiRequest): Promise<${dashToPascal(name)}UpdateOutput> {
    return await this.updateUsecase.execute(body as ${dashToPascal(name)}UpdateInput, { id: String(params.id) });
  }

  @Get(':id')
  @Version('1')
  @Permission('${name}:getbyid')
  async getById(@Req() { params }: ApiRequest): Promise<${dashToPascal(name)}GetByIdOutput> {
    return await this.getByIdUsecase.execute(params as ${dashToPascal(name)}GetByIdInput);
  }

  @Get()
  @Version('1')
  @Permission('${name}:list')
  async list(@Req() { query }: ApiRequest): Promise<${dashToPascal(name)}ListOutput> {
    const input: ${dashToPascal(name)}ListInput = {
      sort: SortHttpSchema.parse(query.sort),
      search: SearchHttpSchema.parse(query.search),
      limit: Number(query.limit),
      page: Number(query.page)
    };

    return await this.listUsecase.execute(input);
  }

  @Delete(':id')
  @Version('1')
  @Permission('${name}:delete')
  async delete(@Req() { params }: ApiRequest): Promise<${dashToPascal(name)}DeleteOutput> {
    return await this.deleteUsecase.execute(params as ${dashToPascal(name)}DeleteInput);
  }
}
`

export {
  getModuleController
}