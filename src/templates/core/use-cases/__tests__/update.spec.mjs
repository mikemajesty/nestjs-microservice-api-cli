import { dashToPascal, snakeToCamel } from "../../../../textUtils.mjs"

const getCoreUsecaseUpdateTest = (name) => `import { Test } from '@nestjs/testing';

import { ILoggerAdapter, LoggerModule } from '@/infra/logger';
import { UpdatedModel } from '@/infra/repository';
import { I${dashToPascal(name)}Update } from '@/modules/${name}/interfaces';
import { ApiNotFoundException } from '@/utils/exception';
import { MockUtils, TestUtils } from '@/utils/test';

import { Schema } from '@/utils/schema';
import { ${dashToPascal(name)}Entity, ${dashToPascal(name)}EntitySchema } from '../../entity/${name}';
import { I${dashToPascal(name)}Repository } from '../../repository/${name}';
import { ${dashToPascal(name)}UpdateInput, ${dashToPascal(name)}UpdateParamsInput, ${dashToPascal(name)}UpdateUsecase } from '../${name}-update';

describe(${dashToPascal(name)}UpdateUsecase.name, () => {
  let usecase: I${dashToPascal(name)}Update;
  let repository: I${dashToPascal(name)}Repository;

  beforeEach(async () => {
    const app = await Test.createTestingModule({
      imports: [LoggerModule],
      providers: [
        MockUtils.mockProvider(I${dashToPascal(name)}Repository),
        {
          provide: I${dashToPascal(name)}Update,
          useFactory: (${snakeToCamel(name)}Repository: I${dashToPascal(name)}Repository, logger: ILoggerAdapter) => {
            return new ${dashToPascal(name)}UpdateUsecase({ repository: ${snakeToCamel(name)}Repository, logger });
          },
          inject: [I${dashToPascal(name)}Repository, ILoggerAdapter]
        }
      ]
    }).compile();

    usecase = app.get(I${dashToPascal(name)}Update);
    repository = app.get(I${dashToPascal(name)}Repository);
  });

  test('when no input is specified, should expect an error', async () => {
    await TestUtils.expectZodError(
      () => usecase.execute({ name: '' } as ${dashToPascal(name)}UpdateInput, {} as ${dashToPascal(name)}UpdateParamsInput),
      (issues) => {
        expect(issues).toEqual(expect.arrayContaining([
          {
            message: expect.any(String),
            path: TestUtils.nameOf<${dashToPascal(name)}UpdateInput>('name')
          },
          {
            message: expect.any(String),
            path: TestUtils.nameOf<${dashToPascal(name)}UpdateParamsInput>('id')
          }
        ]));
      }
    );
  });

  const input = Schema.mock(${dashToPascal(name)}EntitySchema).generate({
    overrides: {
      updatedAt: undefined,
      createdAt: undefined,
      deletedAt: null
    },
    factory: (data) => new ${dashToPascal(name)}Entity(data)
  });

  test('when ${snakeToCamel(name)} not found, should expect an error', async () => {
    repository.findById = MockUtils.mockResolvedValue<${dashToPascal(name)}Entity>(null);

    await expect(usecase.execute({ name: input.name }, { id: MockUtils.UUID() })).rejects.toThrow(ApiNotFoundException);
  });

  test('when ${snakeToCamel(name)} updated successfully, should expect a ${snakeToCamel(name)} updated', async () => {
    repository.findById = MockUtils.mockResolvedValueOnce<${dashToPascal(name)}Entity>(input.clone()).mockResolvedValue(input.clone());
    repository.updateOne = MockUtils.mockResolvedValue<UpdatedModel>();

    await expect(usecase.execute({ name: input.name }, { id: MockUtils.UUID() })).resolves.toEqual(input.toData());
  });
});
`

export {
  getCoreUsecaseUpdateTest
}