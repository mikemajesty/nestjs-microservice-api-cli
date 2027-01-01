import { dashToPascal } from "../../../textUtils.mjs"

const getCoreSingleUsecaseCreate = (name) => `import { ValidateSchema, WithErrorOperation } from '@/utils/decorators';
import type { InferSchema } from '@/utils/schema';
import { Schema } from '@/utils/schema';
import type { IUsecase } from '@/utils/domain/usecase';

export const ${dashToPascal(name)}RenameSchema = Schema.object({ id: Schema.string() });

@WithErrorOperation()
export class ${dashToPascal(name)}RenameUsecase implements IUsecase {
  @ValidateSchema(${dashToPascal(name)}RenameSchema)
  async execute(input: ${dashToPascal(name)}RenameUseCaseInput): Promise<${dashToPascal(name)}RenameUseCaseOutput> {
    return input;
  }
}

export type ${dashToPascal(name)}RenameUseCaseInput = InferSchema<typeof ${dashToPascal(name)}RenameSchema>;
export type ${dashToPascal(name)}RenameUseCaseOutput = ${dashToPascal(name)}RenameUseCaseInput;
`

export {
  getCoreSingleUsecaseCreate
}