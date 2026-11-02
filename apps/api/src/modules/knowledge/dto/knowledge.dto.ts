import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { KnowledgeArticleStatus, KnowledgeCategory, KnowledgeContentType } from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COVER_RE = /^(https:\/\/|\/images\/)[^\s"'<>]+$/;
const COVER_MSG = 'coverImage must be an https URL or an /images/ path';
const toBool = ({ value }: { value: unknown }) =>
  value === true || value === 'true' ? true : value === false || value === 'false' ? false : value;

export class ChecklistGroupDto {
  @ApiProperty({ example: 'Business documents' })
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  @Sanitize()
  group: string;

  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayMaxSize(60)
  @Transform(({ value }) =>
    Array.isArray(value)
      ? value.map((v) => (typeof v === 'string' ? v.replace(/<[^>]*>/g, '').trim() : v)).filter(Boolean)
      : value,
  )
  @IsString({ each: true })
  @MaxLength(240, { each: true })
  items: string[];
}

export class CreateKnowledgeArticleDto {
  @ApiProperty({ example: 'Label claims: what you can and cannot say' })
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  @Sanitize()
  @Trim()
  title: string;

  @ApiPropertyOptional({ description: 'Generated from the title when omitted', example: 'label-claims' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  @Matches(SLUG_RE, { message: 'slug must be lowercase letters, numbers and hyphens' })
  slug?: string;

  @ApiProperty()
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  @Sanitize()
  @Trim()
  summary: string;

  @ApiProperty({ description: 'Markdown subset: ##/### headings, lists, **bold**, [links](url), "> " callouts' })
  @IsString()
  @MaxLength(60000)
  body: string;

  @ApiPropertyOptional({ type: [ChecklistGroupDto], description: 'Required for CHECKLIST content' })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(12)
  @ValidateNested({ each: true })
  @Type(() => ChecklistGroupDto)
  checklistGroups?: ChecklistGroupDto[];

  @ApiProperty({ enum: KnowledgeCategory })
  @IsEnum(KnowledgeCategory)
  category: KnowledgeCategory;

  @ApiPropertyOptional({ enum: KnowledgeContentType, default: KnowledgeContentType.GUIDE })
  @IsOptional()
  @IsEnum(KnowledgeContentType)
  contentType?: KnowledgeContentType;

  @ApiPropertyOptional({ enum: KnowledgeArticleStatus, default: KnowledgeArticleStatus.DRAFT })
  @IsOptional()
  @IsEnum(KnowledgeArticleStatus)
  status?: KnowledgeArticleStatus;

  @ApiPropertyOptional({ description: 'Absolute https URL or an /images/... path' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  @Matches(COVER_RE, { message: COVER_MSG })
  coverImage?: string;

  @ApiPropertyOptional({ description: 'Estimated from the body when omitted' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(120)
  readMinutes?: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @Transform(toBool)
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MaxLength(40, { each: true })
  tags?: string[];

  @ApiPropertyOptional({ example: 'product-classification' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Matches(SLUG_RE, { message: 'relatedServiceSlug must be a slug' })
  relatedServiceSlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  @Sanitize()
  @Trim()
  authorName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(160)
  @Sanitize()
  @Trim()
  metaTitle?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(320)
  @Sanitize()
  @Trim()
  metaDescription?: string;
}

export class UpdateKnowledgeArticleDto {
  @IsOptional() @IsString() @MinLength(5) @MaxLength(255) @Sanitize() @Trim() title?: string;
  @IsOptional() @IsString() @MaxLength(160) @Matches(SLUG_RE, { message: 'slug must be lowercase letters, numbers and hyphens' }) slug?: string;
  @IsOptional() @IsString() @MinLength(10) @MaxLength(500) @Sanitize() @Trim() summary?: string;
  @IsOptional() @IsString() @MaxLength(60000) body?: string;
  @IsOptional() @IsArray() @ArrayMaxSize(12) @ValidateNested({ each: true }) @Type(() => ChecklistGroupDto) checklistGroups?: ChecklistGroupDto[];
  @IsOptional() @IsEnum(KnowledgeCategory) category?: KnowledgeCategory;
  @IsOptional() @IsEnum(KnowledgeContentType) contentType?: KnowledgeContentType;
  @IsOptional() @IsEnum(KnowledgeArticleStatus) status?: KnowledgeArticleStatus;
  /** Send an empty string to clear. */
  @IsOptional() @IsString() @MaxLength(500) @Matches(COVER_RE, { message: COVER_MSG }) coverImage?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(120) readMinutes?: number;
  @IsOptional() @Transform(toBool) @IsBoolean() isFeatured?: boolean;
  @IsOptional() @IsArray() @ArrayMaxSize(10) @IsString({ each: true }) @MaxLength(40, { each: true }) tags?: string[];
  @IsOptional() @IsString() @MaxLength(100) @Matches(SLUG_RE, { message: 'relatedServiceSlug must be a slug' }) relatedServiceSlug?: string;
  @IsOptional() @IsString() @MaxLength(150) @Sanitize() @Trim() authorName?: string;
  @IsOptional() @IsString() @MaxLength(160) @Sanitize() @Trim() metaTitle?: string;
  @IsOptional() @IsString() @MaxLength(320) @Sanitize() @Trim() metaDescription?: string;
}

export class KnowledgeQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 12 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Trim()
  q?: string;

  @ApiPropertyOptional({ enum: KnowledgeCategory })
  @IsOptional()
  @IsEnum(KnowledgeCategory)
  category?: KnowledgeCategory;

  @ApiPropertyOptional({ enum: KnowledgeContentType })
  @IsOptional()
  @IsEnum(KnowledgeContentType)
  type?: KnowledgeContentType;

  @ApiPropertyOptional({ description: 'Only featured articles' })
  @IsOptional()
  @Transform(toBool)
  @IsBoolean()
  featured?: boolean;
}

export class AdminKnowledgeQueryDto extends KnowledgeQueryDto {
  @ApiPropertyOptional({ enum: KnowledgeArticleStatus })
  @IsOptional()
  @IsEnum(KnowledgeArticleStatus)
  status?: KnowledgeArticleStatus;
}
