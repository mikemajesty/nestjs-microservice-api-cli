import pluralize from 'pluralize'
import { dashToPascal } from '../../textUtils.mjs'

const getModuleControllerModule = (name) => {
  const label = name.replaceAll('-', ' ')

  return `import { Controller, Get, Version } from '@nestjs/common'

@Controller('${pluralize(name)}')
export class ${dashToPascal(name)}Controller {
  @Get()
  @Version('1')
  async get(): Promise<string> {
    return 'Hi! Your ${label} module is up and running.'
  }
}
`
}

export {
  getModuleControllerModule
}