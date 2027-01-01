
import pluralize from 'pluralize'
import { dashToPascal, snakeToCamel } from '../../../../textUtils.mjs'

const getCoreUsecaseListTest = (name) => `import { Test } from '@nestjs/testing';

import { ${dashToPascal(name)}ListOutput, ${dashToPascal(name)}ListSchema, ${dashToPascal(name)}ListUsecase } from '@/core/${name}/use-cases/${name}-list';
import { I${dashToPascal(name)}List } from '@/modules/${name}/interfaces';
import { MockUtils } from '@/utils/test/utils';

import { Schema } from '@/utils/schema'
import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../../entity/${name}';
import { I${dashToPascal(name)}Repository } from '../../repository/${name}';

describe(${dashToPascal(name)}ListUsecase.name, () => {
  let usecase: I${dashToPascal(name)}List;
  let repository: I${dashToPascal(name)}Repository;

  beforeEach(async () => {
    const app = await Test.createTestingModule({
      imports: [],
      providers: [
        MockUtils.mockProvider(I${dashToPascal(name)}Repository),
        {
          provide: I${dashToPascal(name)}List,
          useFactory: (${snakeToCamel(name)}Repository: I${dashToPascal(name)}Repository) => {
            return new ${dashToPascal(name)}ListUsecase({ repository: ${snakeToCamel(name)}Repository });
          },
          inject: [I${dashToPascal(name)}Repository]
        }
      ]
    }).compile();

    usecase = app.get(I${dashToPascal(name)}List);
    repository = app.get(I${dashToPascal(name)}Repository);
  });

  const docs = Schema.mock(${dashToPascal(name)}EntitySchema).generateMany(2, {
    overrides: {
      deletedAt: null
    },
    factory: (data) => new ${dashToPascal(name)}Entity(data)
  });

  const input = Schema.mock(${dashToPascal(name)}ListSchema).generate();

  test('when ${pluralize(snakeToCamel(name))} are found, should expect an user list', async () => {
    const output = { docs, page: 1, limit: 1, total: 1 };
    repository.paginate = MockUtils.mockResolvedValue<${dashToPascal(name)}ListOutput>(output);

    await expect(usecase.execute(input)).resolves.toEqual({
      docs: output.docs,
      page: 1,
      limit: 1,
      total: 1
    });
  });

  test('when ${pluralize(snakeToCamel(name))} not found, should expect an empty list', async () => {
    const output = { docs, page: 1, limit: 1, total: 1 };
    repository.paginate = MockUtils.mockResolvedValue<${dashToPascal(name)}ListOutput>(output);

    await expect(usecase.execute(input)).resolves.toEqual(output);
  });
});
`

export {
  getCoreUsecaseListTest
}