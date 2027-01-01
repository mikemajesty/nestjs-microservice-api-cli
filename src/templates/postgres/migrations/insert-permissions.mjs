import { dashToPascal, getPermissionNames, snakeToCamel } from '../../../textUtils.mjs'

// roles/permissions always live in postgres, even when the CRUD module itself is mongo,
// so this migration template is reused for both postgres:crud and mongo:crud scaffolds.
const getInsertPermissionsMigration = (name, timestamp, roleNames) => {
  const permissionsVar = `${snakeToCamel(name)}Permissions`
  const rolesVar = `${snakeToCamel(name)}Roles`
  const className = `insert${dashToPascal(name)}Permissions${timestamp}`
  const permissions = getPermissionNames(name)
  const rolesList = roleNames.map(role => `RoleEnum.${role}`).join(', ')

  return `import { PermissionEntity } from '@/core/permission/entity/permission'
import { RoleEnum } from '@/core/role/entity/role'
import { UUIDUtils } from '@/utils/uuid'
import { ObjectUtils } from '@/utils/object'
import { MigrationInterface, QueryDeepPartialEntity, QueryRunner } from 'typeorm'
import { PermissionPostgresSchema } from '../schemas/permission'
import { RolePostgresSchema } from '../schemas/role'

export const ${permissionsVar} = [
${permissions.map(permission => `  '${permission}'`).join(',\n')}
]

const ${rolesVar} = [${rolesList}]

export class ${className} implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    throw new Error(
      '${className}: review required. Check that the permissions in this migration match your controller routes. ' +
        'If you did not change the routes, just remove this error.'
    )
    for (const permission of ${permissionsVar}) {
      const entity = new PermissionEntity({ id: UUIDUtils.v4(), name: permission })
      await queryRunner.manager.insert(PermissionPostgresSchema, entity as QueryDeepPartialEntity<PermissionPostgresSchema>)
    }

    const roles = await queryRunner.manager.find(RolePostgresSchema)
    const permissions = await queryRunner.manager.find(PermissionPostgresSchema)

    for (const roleName of ${rolesVar}) {
      const role = roles.find((r) => r.name === roleName)

      for (const permissionName of ${permissionsVar}) {
        const permission = permissions.find((p) => p.name === permissionName)
        await queryRunner.query(
          \`INSERT INTO permissions_roles (roles_id, permissions_id) VALUES ('\${ObjectUtils.reach(role, (r) => r.id)}', '\${ObjectUtils.reach(permission, (p) => p.id)}');\`
        )
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const permission of ${permissionsVar}) {
      await queryRunner.manager.delete(PermissionPostgresSchema, { name: permission })
    }
  }
}
`
}

export {
  getInsertPermissionsMigration
}
