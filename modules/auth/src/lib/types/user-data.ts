export type UserData = {
  id: number;
  username: string;
  password: string;
  otpSecret?: string;
  roles: Set<string>;
  permissions: Set<string>;
};
