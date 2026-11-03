import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

const lower = () => Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value));

const PASSWORD_RULES = [
  MinLength(8),
  MaxLength(72),
  Matches(/[A-Z]/, { message: 'password must contain at least one uppercase letter' }),
  Matches(/[0-9]/, { message: 'password must contain at least one number' }),
];
const Password = (): PropertyDecorator => (target, key) => PASSWORD_RULES.forEach((d) => d(target, key));

export const ACCOUNT_TYPES = ['CUSTOMER', 'DISTRIBUTOR'] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const OTP_PURPOSES = ['LOGIN', 'VERIFY', 'RESET'] as const;
export type OtpRequestPurpose = (typeof OTP_PURPOSES)[number];

export class RegisterDto {
  @ApiProperty({ example: 'Sunita Chauhan' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  fullName: string;

  @ApiProperty({ example: 'sunita@example.com' })
  @lower()
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+91 98765 43210' })
  @IsString()
  @Matches(/^\+?[0-9][0-9\s-]{8,17}$/, { message: 'mobile must be a valid phone number' })
  mobile: string;

  @ApiProperty({ description: 'Min 8 chars, one uppercase letter, one number' })
  @IsString()
  @Password()
  password: string;

  @ApiPropertyOptional({ enum: ACCOUNT_TYPES, default: 'CUSTOMER' })
  @IsOptional()
  @IsIn(ACCOUNT_TYPES)
  accountType?: AccountType;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}

export class LoginDto {
  @ApiProperty({ description: 'Email address or mobile number', example: 'sunita@example.com' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Trim()
  identifier: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}

export class RequestOtpDto {
  @ApiProperty({ description: 'Email address or mobile number' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Trim()
  identifier: string;

  @ApiProperty({ enum: OTP_PURPOSES })
  @IsIn(OTP_PURPOSES)
  purpose: OtpRequestPurpose;
}

export class VerifyOtpDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Trim()
  identifier: string;

  @ApiProperty({ example: '482913' })
  @Matches(/^\d{6}$/, { message: 'code must be the 6-digit OTP' })
  code: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}

export class ResetPasswordDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Trim()
  identifier: string;

  @ApiProperty({ example: '482913' })
  @Matches(/^\d{6}$/, { message: 'code must be the 6-digit OTP' })
  code: string;

  @ApiProperty()
  @IsString()
  @Password()
  newPassword: string;
}

export class CreateAuthDto extends RegisterDto {}

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'Sunita Chauhan' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  fullName?: string;

  @ApiPropertyOptional({ example: '+91 98765 43210', description: 'Changing the number marks it as unverified' })
  @IsOptional()
  @IsString()
  @Matches(/^\+?[0-9][0-9\s-]{8,17}$/, { message: 'mobile must be a valid phone number' })
  mobile?: string;
}
