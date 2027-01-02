import {
  DeleteOneById,
  DeviceId,
  GetMany,
  GetOneById,
  ParamId,
  PatchOneById,
  PostOne,
  Rest,
  UserId,
} from '@aenode/nest';

@Rest('samples')
export class SampleController {
  @PostOne()
  createOne() {
    return {};
  }
  @GetMany()
  findMany() {
    return [];
  }

  @GetOneById()
  findOneById(@ParamId() id: number) {
    return { id };
  }
  @PatchOneById()
  updateOneById(@ParamId() id: number) {
    return { id };
  }

  @DeleteOneById()
  deleteOneById(@ParamId() id: number, @UserId() userId: number, @DeviceId() deviceId: number) {
    return { id, userId, deviceId };
  }
}
