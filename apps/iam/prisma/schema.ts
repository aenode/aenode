import {
  email,
  junctionModel,
  model,
  modelWithName,
  ownerRelationField,
  pass,
  ProjectSchema,
  text,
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

export function otpModel() {
  return model({
    secret: text({ encript: true }),
    relations: { user: ownerRelationField('User') },
  });
}

export function project() {
  return {
    name: 'iam',
    port: 3000,
    description: 'Identity and access management system',
    models: {
      user: userModel(),
      role: roleModel(),
      permission: permissionModel(),
      userRole: userRoleModel(),
      userPermission: userPermissionModel(),
      rolePermission: rolePermissoinModel(),
    },
  } satisfies ProjectSchema;
}

export default project();
