import { dashToPascal } from "../../../textUtils.mjs"

const getCoreSingleEntity = (name) => `import { BaseEntity } from '@/utils/domain';
import { InferSchema, Schema } from '@/utils/schema';

const ID = Schema.uuid();
const Name = Schema.string().trim().min(1).max(200);

export const ${dashToPascal(name)}EntitySchema = Schema.object({
  id: ID,
  name: Name
}).extend(Schema.EntityFields);

type ${dashToPascal(name)} = InferSchema<typeof ${dashToPascal(name)}EntitySchema>;

export class ${dashToPascal(name)}Entity extends BaseEntity<${dashToPascal(name)}Entity>() {
  readonly name!: ${dashToPascal(name)}['name'];

  constructor(entity: ${dashToPascal(name)}) {
    super(${dashToPascal(name)}EntitySchema);
    this.validate(entity);
    this.ensureID();
  }
}
`

export {
  getCoreSingleEntity
}