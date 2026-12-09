export class BaseSession {
  id: number;
  userId: number;
  deviceUuid?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export class BaseCreateUserSession {
  userId: number;
  deviceUuid?: string;
  ipAddress?: string;
  userAgent?: string;
}
