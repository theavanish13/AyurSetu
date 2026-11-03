import { IsBoolean, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, ValidateBy } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ICON_RE = /^(https:\/\/|\/)[^\s"'<>]+$/;
// Uploaded images arrive pre-compressed from the admin console as data URLs.
const ICON_DATA_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
const ICON_MAX = 90000;
const validIcon = (v: unknown) =>
  typeof v === 'string' && v.length <= ICON_MAX && (ICON_DATA_RE.test(v) || (v.length <= 500 && ICON_RE.test(v)));
const toBool = ({ value }: { value: unknown }) =>
  value === true || value === 'true' ? true : value === false || value === 'false' ? false : value;

export class CreateCategoriesDto {
  @ApiProperty({ example: 'Herbal Supplements' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @Sanitize()
  @Trim()
  title: string;

  @ApiPropertyOptional({ description: 'Generated from the title when omitted', example: 'herbal-supplements' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  @Matches(SLUG_RE, { message: 'slug must be lowercase letters, numbers and hyphens' })
  slug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Sanitize()
  @Trim()
  description?: string;

  @ApiPropertyOptional({ description: 'Parent category id for a subcategory (one level only)' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  parentId?: string;

  @ApiPropertyOptional({ description: 'Sort position; appended to the end when omitted' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(32000)
  displayOrder?: number;

  @ApiPropertyOptional({ description: 'https URL, a /path, or an uploaded image as a png/jpeg/webp data URL (max ~65 KB)' })
  @IsOptional()
  @IsString()
  @ValidateBy({
    name: 'isCategoryIcon',
    validator: {
      validate: (v: unknown) => validIcon(v),
      defaultMessage: () => 'iconUrl must be an https URL, a /path, or a png/jpeg/webp image under 65 KB',
    },
  })
  iconUrl?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @Transform(toBool)
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateCategoriesDto extends PartialType(CreateCategoriesDto) {}
