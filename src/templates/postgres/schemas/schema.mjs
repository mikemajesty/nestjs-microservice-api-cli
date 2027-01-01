
import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

const getModuleSchema = (name) => `import { getRepositoryToken } from '@nestjs/typeorm'
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Repository,
  UpdateDateColumn
} from 'typeorm';
import { ${dashToPascal(name)}Entity } from '@/core/${name}/entity/${name}'
import type { AnyFunction } from '@/utils/types'
import { PostgresConnectionName, type IPostgresSchema } from '../../types'


@Entity({ name: '${pluralize(name)}' })
export class ${dashToPascal(name)}PostgresSchema extends BaseEntity implements IPostgresSchema {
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

  connectionName = PostgresConnectionName.PRIMARY;

  repository(): AnyFunction | string {
    return getRepositoryToken(${dashToPascal(name)}PostgresSchema, this.connectionName)
  }
}
export type ${dashToPascal(name)}PostgresModel = ${dashToPascal(name)}PostgresSchema & ${dashToPascal(name)}Entity
export type ${dashToPascal(name)}PostgresModelRepository = Repository<${dashToPascal(name)}PostgresModel>
`

export {
  getModuleSchema
}