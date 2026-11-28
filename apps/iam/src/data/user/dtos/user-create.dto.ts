import type { Prisma } from '@aenode/iam-db/client';
import { ApiProperty } from '@nestjs/swagger';
import {
    IsEmail,
    IsOptional,
    IsStrongPassword,
    IsUUID,
    MaxLength,
} from 'class-validator';

export class UserCreateDto implements Prisma.UserCreateInput {
  @ApiProperty() @IsUUID('7') uuid?: string | undefined;
  @ApiProperty() @IsEmail() username: string;
  @ApiProperty() @IsStrongPassword() password: string;
  @ApiProperty() @MaxLength(255) firstName: string;
  @ApiProperty() @MaxLength(255) lastName: string;
  @ApiProperty() @IsOptional() @MaxLength(255) middleName?: string;
}
