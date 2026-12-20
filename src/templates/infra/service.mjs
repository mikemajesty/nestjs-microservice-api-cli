import { dashToPascal } from "../../textUtils.mjs"

const getServiceInfra = (name) => `import { Injectable } from '@nestjs/common';

import { ValidateSchema } from '@/utils/decorators';
import { ${dashToPascal(name)}GetInput, ${dashToPascal(name)}GetOutput, ${dashToPascal(name)}GetSchema } from './types'

import { I${dashToPascal(name)}Adapter } from './adapter';

@Injectable()
export class ${dashToPascal(name)}Service implements I${dashToPascal(name)}Adapter {
  @ValidateSchema(${dashToPascal(name)}GetSchema)
  get(input: ${dashToPascal(name)}GetInput): ${dashToPascal(name)}GetOutput {
     return {
        message: \`Hey \${input.name}! 👋 Your ${dashToPascal(name)} infra module is up and running. Time to build something great!\`
    }
  }
}
`

export {
  getServiceInfra
}