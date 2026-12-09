export class BaseUser {
  id: number;
  username: string;
  password: string;
  roles: Set<string>;
  permissions: Set<string>;
  constructor(value: BaseUser) {
    this.id = value.id;
    this.username = value.username;
    this.password = value.password;
    this.roles = value.roles;
    this.permissions = value.permissions;
  }
}
