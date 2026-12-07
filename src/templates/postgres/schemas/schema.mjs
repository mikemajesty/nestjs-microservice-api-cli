
import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

const getModuleSchema = (name) => `import { AnyFunction, IPostgresSchema } from '@/utils/types'
import { getRepositoryToken } from '@nestjs/typeorm'
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  UpdateDateColumn
} from 'typeorm';
import { PostgresConnectionName } from '../../types'


@Entity({ name: '${pluralize(name)}' })
export class ${dashToPascal(name)}Schema extends BaseEntity implements IPostgresSchema {
  @Column({ type: 'uuid', primary: true })
  id!: string;

  @Column('text')
  name!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt!: Date;

  repository(): AnyFunction | string {
    return getRepositoryToken(${dashToPascal(name)}Schema, PostgresConnectionName.POSTGRES)
  }
}
`

export {
  getModuleSchema
}