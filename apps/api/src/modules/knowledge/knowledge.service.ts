import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { KnowledgeArticleStatus, KnowledgeContentType, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import {
  AdminKnowledgeQueryDto,
  CreateKnowledgeArticleDto,
  KnowledgeQueryDto,
  UpdateKnowledgeArticleDto,
} from './dto/knowledge.dto';

type Groups = Array<{ group: string; items: string[] }>;

const PUBLIC_LIST_SELECT = {
  id: true,
  slug: true,
  title: true,
  summary: true,
  category: true,
  contentType: true,
  coverImage: true,
  readMinutes: true,
  isFeatured: true,
  tags: true,
  authorName: true,
  publishedAt: true,
  checklistGroups: true,
} satisfies Prisma.KnowledgeArticleSelect;

/** Strips HTML/script vectors from markdown while keeping line breaks (the generic sanitiser collapses them). */
export function sanitizeMarkdown(input: string): string {
  return input
    .replace(/\r\n?/g, '\n')
    .replace(/<(script|style|iframe|object|embed)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\(\s*(?:javascript|vbscript|data):/gi, '(#blocked:')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '');
}

function checklistCount(groups: unknown): number {
  if (!Array.isArray(groups)) return 0;
  return groups.reduce((n, g) => n + (Array.isArray(g?.items) ? g.items.length : 0), 0);
}

@Injectable()
export class KnowledgeService {
  private readonly logger = new Logger(KnowledgeService.name);

  constructor(private readonly prisma: PrismaService) {}

  // ---------------------------------------------------------------- public

  async listPublished(query: KnowledgeQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 12;
    const where: Prisma.KnowledgeArticleWhereInput = { status: KnowledgeArticleStatus.PUBLISHED };
    if (query.category) where.category = query.category;
    if (query.type) where.contentType = query.type;
    if (query.featured) where.isFeatured = true;
    if (query.q) {
      where.OR = [
        { title: { contains: query.q, mode: 'insensitive' } },
        { summary: { contains: query.q, mode: 'insensitive' } },
        { tags: { has: query.q.toLowerCase() } },
      ];
    }

    const [total, rows] = await Promise.all([
      this.prisma.knowledgeArticle.count({ where }),
      this.prisma.knowledgeArticle.findMany({
        where,
        select: PUBLIC_LIST_SELECT,
        orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      items: rows.map(({ checklistGroups, ...rest }) => {
        const isChecklist = rest.contentType === KnowledgeContentType.CHECKLIST;
        return {
          ...rest,
          itemCount: isChecklist ? checklistCount(checklistGroups) : undefined,
          groupNames: isChecklist && Array.isArray(checklistGroups) ? (checklistGroups as unknown as Groups).map((g) => g.group) : undefined,
        };
      }),
      meta: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  async getPublishedBySlug(slug: string) {
    const article = await this.prisma.knowledgeArticle.findFirst({
      where: { slug, status: KnowledgeArticleStatus.PUBLISHED },
      select: {
        ...PUBLIC_LIST_SELECT,
        body: true,
        relatedServiceSlug: true,
        metaTitle: true,
        metaDescription: true,
        updatedAt: true,
      },
    });
    if (!article) throw new NotFoundException(`Article '${slug}' not found`);

    // Fire-and-forget; a failed counter must never break reading.
    this.prisma.knowledgeArticle
      .update({ where: { slug }, data: { viewCount: { increment: 1 } }, select: { id: true } })
      .catch((err: Error) => this.logger.warn(`view count update failed for ${slug}: ${err.message}`));

    const related = await this.prisma.knowledgeArticle.findMany({
      where: { status: KnowledgeArticleStatus.PUBLISHED, slug: { not: slug } },
      select: { slug: true, title: true, category: true, contentType: true, readMinutes: true },
      orderBy: { publishedAt: 'desc' },
      take: 12,
    });
    // Same category first, then newest.
    related.sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category));

    return { ...article, related: related.slice(0, 3) };
  }

  // ----------------------------------------------------------------- admin

  async listAdmin(query: AdminKnowledgeQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const where: Prisma.KnowledgeArticleWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.category) where.category = query.category;
    if (query.type) where.contentType = query.type;
    if (query.q) {
      where.OR = [
        { title: { contains: query.q, mode: 'insensitive' } },
        { slug: { contains: query.q, mode: 'insensitive' } },
      ];
    }

    const [total, items, grouped] = await Promise.all([
      this.prisma.knowledgeArticle.count({ where }),
      this.prisma.knowledgeArticle.findMany({
        where,
        select: {
          id: true,
          slug: true,
          title: true,
          summary: true,
          category: true,
          contentType: true,
          status: true,
          isFeatured: true,
          readMinutes: true,
          viewCount: true,
          publishedAt: true,
          updatedAt: true,
          coverImage: true,
          author: { select: { id: true, firstName: true, lastName: true } },
        },
        orderBy: { updatedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.knowledgeArticle.groupBy({ by: ['status'], _count: { status: true } }),
    ]);

    const byStatus = grouped.reduce((acc, g) => ({ ...acc, [g.status]: g._count.status }), {} as Record<string, number>);
    return {
      items,
      counts: {
        all: Object.values(byStatus).reduce((a, b) => a + b, 0),
        draft: byStatus[KnowledgeArticleStatus.DRAFT] || 0,
        published: byStatus[KnowledgeArticleStatus.PUBLISHED] || 0,
        archived: byStatus[KnowledgeArticleStatus.ARCHIVED] || 0,
      },
      meta: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  async getAdmin(id: string) {
    const article = await this.prisma.knowledgeArticle.findUnique({ where: { id } });
    if (!article) throw new NotFoundException(`Article '${id}' not found`);
    return article;
  }

  async create(dto: CreateKnowledgeArticleDto, actorUserId: string) {
    const contentType = dto.contentType ?? KnowledgeContentType.GUIDE;
    const status = dto.status ?? KnowledgeArticleStatus.DRAFT;
    const body = sanitizeMarkdown(dto.body);
    this.assertPublishable(status, contentType, body, dto.checklistGroups);

    const slug = await this.uniqueSlug(dto.slug || slugify(dto.title));

    return this.prisma.knowledgeArticle.create({
      data: {
        slug,
        title: dto.title,
        summary: dto.summary,
        body,
        checklistGroups: this.groupsJson(contentType, dto.checklistGroups),
        category: dto.category,
        contentType,
        status,
        coverImage: dto.coverImage || null,
        readMinutes: dto.readMinutes ?? this.estimateReadMinutes(body),
        isFeatured: dto.isFeatured ?? false,
        tags: this.cleanTags(dto.tags),
        relatedServiceSlug: dto.relatedServiceSlug || null,
        authorName: dto.authorName || undefined,
        authorId: actorUserId,
        metaTitle: dto.metaTitle || null,
        metaDescription: dto.metaDescription || null,
        publishedAt: status === KnowledgeArticleStatus.PUBLISHED ? new Date() : null,
      },
    });
  }

  async update(id: string, dto: UpdateKnowledgeArticleDto) {
    const existing = await this.getAdmin(id);

    const contentType = dto.contentType ?? existing.contentType;
    const status = dto.status ?? existing.status;
    const body = dto.body !== undefined ? sanitizeMarkdown(dto.body) : existing.body;
    const groups = dto.checklistGroups ?? (existing.checklistGroups as unknown as Groups | null);
    this.assertPublishable(status, contentType, body, groups);

    let slug: string | undefined;
    if (dto.slug && dto.slug !== existing.slug) {
      slug = await this.uniqueSlug(dto.slug, id);
      if (slug !== dto.slug) throw new ConflictException(`Slug '${dto.slug}' is already in use`);
    }

    const becamePublished = status === KnowledgeArticleStatus.PUBLISHED && !existing.publishedAt;
    const isChecklist = contentType === KnowledgeContentType.CHECKLIST;

    return this.prisma.knowledgeArticle.update({
      where: { id },
      data: {
        slug,
        title: dto.title,
        summary: dto.summary,
        body: dto.body !== undefined ? body : undefined,
        checklistGroups: !isChecklist
          ? Prisma.DbNull
          : dto.checklistGroups !== undefined
            ? this.groupsJson(contentType, dto.checklistGroups)
            : undefined,
        category: dto.category,
        contentType: dto.contentType,
        status: dto.status,
        coverImage: dto.coverImage === undefined ? undefined : dto.coverImage || null,
        readMinutes: dto.readMinutes ?? (dto.body !== undefined ? this.estimateReadMinutes(body) : undefined),
        isFeatured: dto.isFeatured,
        tags: dto.tags ? this.cleanTags(dto.tags) : undefined,
        relatedServiceSlug: dto.relatedServiceSlug === undefined ? undefined : dto.relatedServiceSlug || null,
        authorName: dto.authorName || undefined,
        metaTitle: dto.metaTitle === undefined ? undefined : dto.metaTitle || null,
        metaDescription: dto.metaDescription === undefined ? undefined : dto.metaDescription || null,
        publishedAt: becamePublished ? new Date() : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.getAdmin(id);
    await this.prisma.knowledgeArticle.delete({ where: { id } });
    return { success: true };
  }

  // --------------------------------------------------------------- helpers

  private assertPublishable(status: KnowledgeArticleStatus, type: KnowledgeContentType, body: string, groups?: Groups | null) {
    if (status !== KnowledgeArticleStatus.PUBLISHED) return;
    if (body.length < 50) throw new BadRequestException('A published article needs at least 50 characters of body text.');
    if (type === KnowledgeContentType.CHECKLIST && checklistCount(groups) === 0) {
      throw new BadRequestException('A published checklist needs at least one checklist item.');
    }
  }

  private groupsJson(type: KnowledgeContentType, groups?: Groups) {
    if (type !== KnowledgeContentType.CHECKLIST || !groups?.length) return Prisma.DbNull;
    const cleaned = groups
      .map((g) => ({ group: g.group.trim(), items: g.items.map((i) => i.trim()).filter(Boolean) }))
      .filter((g) => g.group && g.items.length);
    return cleaned.length ? (cleaned as unknown as Prisma.InputJsonValue) : Prisma.DbNull;
  }

  private cleanTags(tags?: string[]) {
    return Array.from(new Set((tags ?? []).map((t) => t.trim().toLowerCase()).filter(Boolean)));
  }

  private estimateReadMinutes(body: string) {
    return Math.min(120, Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200)));
  }

  private async uniqueSlug(base: string, ignoreId?: string): Promise<string> {
    const root = slugify(base) || 'article';
    for (let i = 0; i < 20; i++) {
      const candidate = i === 0 ? root : `${root}-${i + 1}`;
      const clash = await this.prisma.knowledgeArticle.findUnique({ where: { slug: candidate }, select: { id: true } });
      if (!clash || clash.id === ignoreId) return candidate;
    }
    throw new ConflictException('Could not allocate a unique slug. Please choose one manually.');
  }
}
