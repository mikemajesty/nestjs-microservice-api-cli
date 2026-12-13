
import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

const getModuleSchema = (name) => `import { DynamicModule } from '@nestjs/common'
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm'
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
import { AnyFunction, IPostgresSchema } from '@/utils/types'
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
    return getRepositoryToken(${dashToPascal(name)}Schema, PostgresConnectionName.PRIMARY)
  }
}
export type ${dashToPascal(name)}PostgresModel = ${dashToPascal(name)}Schema & ${dashToPascal(name)}Entity
export type ${dashToPascal(name)}PostgresModelRepository = Repository<${dashToPascal(name)}PostgresModel>
export const TypeOrm${dashToPascal(name)}Module: DynamicModule = TypeOrmModule.forFeature(
  [${dashToPascal(name)}Schema],
  PostgresConnectionName.PRIMARY
)
`

export {
  getModuleSchema
}