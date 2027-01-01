import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

// AuthTestContext provides the PostgreSQL/Redis containers, guards, and shared
// authentication fixtures for the generated controller test.
const getModuleControllerE2ETest = (name) => `/**
 * @see https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/master/guides/modules/test.md
 */
import { ${dashToPascal(name)}CreateOutput, ${dashToPascal(name)}CreateSchema } from '@/core/${name}/use-cases/${name}-create';
import { ${dashToPascal(name)}GetByIdOutput } from '@/core/${name}/use-cases/${name}-get-by-id';
import { ${dashToPascal(name)}ListOutput } from '@/core/${name}/use-cases/${name}-list';
import { ${dashToPascal(name)}UpdateOutput } from '@/core/${name}/use-cases/${name}-update';
import { Schema } from '@/utils/schema'
import { TestUtils } from '@/utils/test'
import { type AuthTestApp, AuthTestContext } from '@/utils/test/e2e'
import { ${dashToPascal(name)}Controller } from '../controller';
import { ${dashToPascal(name)}Module } from '../module';

describe(${dashToPascal(name)}Controller.name, () => {
  let context: AuthTestApp;
  const auth = new AuthTestContext();

  beforeAll(async () => {
    await auth.start();
    context = await auth.createApp({ imports: [${dashToPascal(name)}Module] });
  });

  beforeEach(async () => auth.up(context.module));
  afterEach(async () => auth.down());

  it(\`/GET /v1/${pluralize(name)}\`, async () => {
    const response = await context.request.authenticated('get', '/${pluralize(name)}').expect(200);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}ListOutput>('docs'));
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}ListOutput>('limit'));
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}ListOutput>('page'));
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}ListOutput>('total'));
  });

  it('/POST /${pluralize(name)} should create a ${name}', async () => {
    const mock = Schema.mock(${dashToPascal(name)}CreateSchema);
    const entity = mock.generate();
    const response = await context.request.authenticated('post', '/${pluralize(name)}').send(entity).expect(201);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}CreateOutput>('id'));
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}CreateOutput>('created'), true);
  });

  it('/GET /${pluralize(name)}/:id should get by id', async () => {
    const entity = Schema.mock(${dashToPascal(name)}CreateSchema).generate();
    const createRes = await context.request.authenticated('post', '/${pluralize(name)}').send(entity).expect(201);
    const id = createRes.body.id;

    const response = await context.request.authenticated('get', \`/${pluralize(name)}/\${id}\`).expect(200);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}GetByIdOutput>('id'), id);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}GetByIdOutput>('name'), entity.name);
  });

  it('/PUT /${pluralize(name)}/:id should update ${name}', async () => {
    const entity = Schema.mock(${dashToPascal(name)}CreateSchema).generate();
    const createRes = await context.request.authenticated('post', '/${pluralize(name)}').send(entity).expect(201);

    const id = createRes.body.id;
    const update = Schema.mock(${dashToPascal(name)}CreateSchema).generate();

    const response = await context.request.authenticated('put', \`/${pluralize(name)}/\${id}\`).send(update).expect(200);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}UpdateOutput>('id'), id);
    expect(response.body).toHaveProperty(TestUtils.nameOf<${dashToPascal(name)}UpdateOutput>('name'), update.name);
  });

  it('/DELETE /${pluralize(name)}/:id should delete ${name}', async () => {
    const entity = Schema.mock(${dashToPascal(name)}CreateSchema).generate();
    const createRes = await context.request.authenticated('post', '/${pluralize(name)}').send(entity).expect([200, 201]);

    const id = createRes.body.id;
    const response = await context.request.authenticated('delete', \`/${pluralize(name)}/\${id}\`);
    expect([200, 204]).toContain(response.status);
  });

  afterAll(async () => {
    await context?.app?.close();
    await auth.close();
  });
});
`

export {
  getModuleControllerE2ETest
}
