import { dashToPascal } from "../../textUtils.mjs"

const getTypesInfra = (name) => `import { InferSchema, Schema } from '@/utils/schema';

export const ${dashToPascal(name)}GetSchema = Schema.object({ name: Schema.string().trim() })

export type ${dashToPascal(name)}GetInput = InferSchema<typeof ${dashToPascal(name)}GetSchema>
export type ${dashToPascal(name)}GetOutput = { message: string };
`

export {
  getTypesInfra
}