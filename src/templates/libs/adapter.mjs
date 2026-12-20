import { dashToPascal } from "../../textUtils.mjs"

const getAdapterLib = (name) => `import { ${dashToPascal(name)}GetInput, ${dashToPascal(name)}GetOutput } from './types';

export abstract class I${dashToPascal(name)}Adapter {
  abstract get(input: ${dashToPascal(name)}GetInput): ${dashToPascal(name)}GetOutput;
}
`

export { getAdapterLib }