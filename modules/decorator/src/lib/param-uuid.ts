import { Param, ParseUUIDPipe } from '@nestjs/common';

export const ParamUUID = () => Param('id', ParseUUIDPipe);
