import {
  email,
  junctionModel,
  model,
  modelWithName,
  pass,
  ProjectSchema,
} from '@aenode/schema';

export function userModel() {
  return model({
    username: email({ required: true, unique: true }),
    password: pass({ required: true }),
  });
}

export function roleModel() {
  return modelWithName();
}

export function permissionModel() {
  return modelWithName();
}

export function userRoleModel() {
  return junctionModel('User', 'Role');
}

export function userPermissionModel() {
  return junctionModel('User', 'Permission');
}

export function rolePermissoinModel() {
  return junctionModel('Role', 'Permission');
}

export default {
  name: 'iam',
  port: 3000,
  description: 'Identity and access management system',
  models: [
    userModel(),
    roleModel(),
    permissionModel(),
    userRoleModel(),
    userPermissionModel(),
    rolePermissoinModel(),
  ],
  enums: [],
  objects: [],
} as ProjectSchema;
