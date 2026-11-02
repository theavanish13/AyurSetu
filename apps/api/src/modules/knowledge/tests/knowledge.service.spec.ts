import { BadRequestException, NotFoundException } from '@nestjs/common';
import { KnowledgeArticleStatus, KnowledgeCategory, KnowledgeContentType } from '@prisma/client';
import { KnowledgeService, sanitizeMarkdown, slugify } from '../knowledge.service';

describe('Knowledge helpers', () => {
  it('slugifies titles', () => {
    expect(slugify('Label claims: what you can & cannot say!')).toBe('label-claims-what-you-can-and-cannot-say');
    expect(slugify('  --Hello--  ')).toBe('hello');
  });

  it('removes HTML and script vectors but keeps markdown line breaks', () => {
    const out = sanitizeMarkdown('## Title\r\n\r\n<script>alert(1)</script>Text <b>bold</b> [x](javascript:alert(1))\n\n\n\n- item');
    expect(out).toBe('## Title\n\nText bold [x](#blocked:alert(1))\n\n- item');
  });
});

describe('KnowledgeService', () => {
  const makePrisma = (overrides: Record<string, unknown> = {}) => ({
    knowledgeArticle: {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockImplementation(({ data }) => Promise.resolve({ id: 'id-1', ...data })),
      findFirst: jest.fn().mockResolvedValue(null),
      ...overrides,
    },
  });

  it('creates a draft with a generated unique slug and estimated read time', async () => {
    const service = new KnowledgeService(makePrisma() as never);
    const res = await service.create(
      { title: 'Preparing for online licence applications', summary: 'Getting documents ready', body: 'word '.repeat(400), category: KnowledgeCategory.LICENSING } as never,
      'user-1',
    );
    expect(res.slug).toBe('preparing-for-online-licence-applications');
    expect(res.status).toBe(KnowledgeArticleStatus.DRAFT);
    expect(res.publishedAt).toBeNull();
    expect(res.readMinutes).toBe(2);
  });

  it('suffixes the slug when it is already taken', async () => {
    const prisma = makePrisma({
      findUnique: jest.fn().mockResolvedValueOnce({ id: 'other' }).mockResolvedValueOnce(null),
    });
    const service = new KnowledgeService(prisma as never);
    const res = await service.create(
      { title: 'Duplicate title here', summary: 'Summary text here', body: 'x', category: KnowledgeCategory.EXPORT } as never,
      'u',
    );
    expect(res.slug).toBe('duplicate-title-here-2');
  });

  it('refuses to publish an empty checklist', async () => {
    const service = new KnowledgeService(makePrisma() as never);
    await expect(
      service.create(
        {
          title: 'Empty checklist',
          summary: 'Nothing in it yet',
          body: 'An introduction that is comfortably longer than fifty characters in total.',
          category: KnowledgeCategory.LICENSING,
          contentType: KnowledgeContentType.CHECKLIST,
          status: KnowledgeArticleStatus.PUBLISHED,
        } as never,
        'u',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns 404 for unpublished or missing slugs', async () => {
    const service = new KnowledgeService(makePrisma() as never);
    await expect(service.getPublishedBySlug('nope')).rejects.toBeInstanceOf(NotFoundException);
  });
});
