
import pluralize from 'pluralize'
import { dashToPascal } from '../../../textUtils.mjs'

const getModuleSchema = (name) => `import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, PaginateModel, Schema as MongooseSchema } from 'mongoose';
import paginate from 'mongoose-paginate-v2';

import { ${dashToPascal(name)}Entity } from '@/core/${name}/entity/${name}';
import type { MongoRepositoryModelSessionType } from '@/utils/mongoose';
import { IMongoSchema, MongoConnectionName } from '../../types';

@Schema({
  collection: '${pluralize(name)}',
  autoIndex: true,
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})
export class ${dashToPascal(name)}Mongo implements IMongoSchema<${dashToPascal(name)}MongoModel> {
  @Prop({ type: String })
  _id!: string;

  @Prop({ min: 0, max: 200, required: true, type: String })
  name!: string;

  @Prop({ type: Date, default: null })
  deletedAt!: Date;

  repository(connection: mongoose.Connection): ${dashToPascal(name)}MongoModelRepository {
    const repository = connection.model<${dashToPascal(name)}MongoModel, PaginateModel<${dashToPascal(name)}MongoModel>>(this.constructor.name, ${dashToPascal(name)}MongoSchema as MongooseSchema);
    return repository;
  }

  connectionName = MongoConnectionName.PRIMARY;
}

const ${dashToPascal(name)}MongoSchema = SchemaFactory.createForClass(${dashToPascal(name)}Mongo);

${dashToPascal(name)}MongoSchema.index({ name: 1 }, { partialFilterExpression: { deletedAt: { \$eq: null } } });

${dashToPascal(name)}MongoSchema.plugin(paginate);

${dashToPascal(name)}MongoSchema.virtual('id').get(function () {
  return this._id;
});

export { ${dashToPascal(name)}MongoSchema };

export type ${dashToPascal(name)}MongoModel = Document & ${dashToPascal(name)}Entity;
export type ${dashToPascal(name)}MongoModelRepository = MongoRepositoryModelSessionType<PaginateModel<${dashToPascal(name)}MongoModel>>;
`

export {
  getModuleSchema
}