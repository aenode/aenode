export type SessionData = {
  /**
   * Session id
   */
  id: number;

  /**
   * User id
   */
  userId: number;

  /**
   * Device uuid
   */
  deviceUuid?: string;

  /**
   * User agent
   */
  userAgent?: string;

  /**
   * Ip address
   */
  ipAddress?: string;
};

export type SessionCreateInput = Omit<SessionData, 'id'>;
