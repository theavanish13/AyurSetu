import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateCategoriesDto, UpdateCategoriesDto } from './dto/create-categories.dto';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50)
    .replace(/-+$/g, '');
}

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const categories = await this.prisma.category.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
      include: {
        _count: {
          select: {
            products: {
              where: { status: 'PUBLISHED' },
            },
          },
        },
      },
    });

    return categories.map((cat) => ({
      id: cat.id,
      slug: cat.slug || cat.id,
      title: cat.title,
      description: cat.description,
      iconUrl: cat.iconUrl,
      displayOrder: cat.displayOrder,
      productCount: cat._count.products,
    }));
  }

  async findBySlug(slug: string) {
    const category = await this.prisma.category.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
        isActive: true,
      },
      include: {
        children: {
          where: { isActive: true },
          orderBy: { displayOrder: 'asc' },
        },
        _count: {
          select: {
            products: {
              where: { status: 'PUBLISHED' },
            },
          },
        },
      },
    });

    if (!category) {
      throw new NotFoundException(`Category with slug '${slug}' not found`);
    }

    return {
      id: category.id,
      slug: category.slug || category.id,
      title: category.title,
      description: category.description,
      iconUrl: category.iconUrl,
      displayOrder: category.displayOrder,
      productCount: category._count.products,
      children: category.children.map((c) => ({
        id: c.id,
        slug: c.slug || c.id,
        title: c.title,
        description: c.description,
      })),
    };
  }

  // ---------------------------------------------------------------------------
  // Admin management
  // ---------------------------------------------------------------------------

  async listAdmin() {
    const rows = await this.prisma.category.findMany({
      orderBy: [{ displayOrder: 'asc' }, { title: 'asc' }],
      include: {
        parent: { select: { id: true, title: true } },
        _count: { select: { products: true, children: true } },
      },
    });
    return {
      items: rows.map((c) => ({
        id: c.id,
        slug: c.slug || c.id,
        title: c.title,
        description: c.description,
        iconUrl: c.iconUrl,
        displayOrder: c.displayOrder,
        isActive: c.isActive,
        parentId: c.parentId,
        parentTitle: c.parent?.title ?? null,
        productCount: c._count.products,
        childCount: c._count.children,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      })),
      counts: {
        all: rows.length,
        active: rows.filter((c) => c.isActive).length,
        inactive: rows.filter((c) => !c.isActive).length,
      },
    };
  }

  async create(dto: CreateCategoriesDto) {
    const slug = dto.slug ?? slugify(dto.title);
    if (!slug) throw new BadRequestException('Could not derive a slug from the title; provide one');

    const clash = await this.prisma.category.findFirst({
      where: { OR: [{ id: slug }, { slug }] },
      select: { id: true },
    });
    if (clash) throw new ConflictException(`A category with slug '${slug}' already exists`);
    if (dto.parentId) await this.assertValidParent(dto.parentId);

    let displayOrder = dto.displayOrder;
    if (displayOrder === undefined) {
      const max = await this.prisma.category.aggregate({ _max: { displayOrder: true } });
      displayOrder = (max._max.displayOrder ?? 0) + 1;
    }

    try {
      return await this.prisma.category.create({
        data: {
          id: slug,
          slug,
          title: dto.title,
          description: dto.description ?? null,
          parentId: dto.parentId ?? null,
          displayOrder,
          iconUrl: dto.iconUrl ?? null,
          isActive: dto.isActive ?? true,
        },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        throw new ConflictException(`A category with slug '${slug}' already exists`);
      }
      throw err;
    }
  }

  async update(id: string, dto: UpdateCategoriesDto) {
    const existing = await this.prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { children: true } } },
    });
    if (!existing) throw new NotFoundException(`Category '${id}' not found`);

    if (dto.slug && dto.slug !== (existing.slug ?? existing.id)) {
      const clash = await this.prisma.category.findFirst({
        where: { slug: dto.slug, NOT: { id } },
        select: { id: true },
      });
      if (clash) throw new ConflictException(`A category with slug '${dto.slug}' already exists`);
    }
    if (dto.parentId !== undefined) {
      if (dto.parentId === id) throw new BadRequestException('A category cannot be its own parent');
      if (dto.parentId && existing._count.children > 0) {
        throw new BadRequestException('A category with subcategories cannot itself become a subcategory');
      }
      if (dto.parentId) await this.assertValidParent(dto.parentId);
    }

    return this.prisma.category.update({
      where: { id },
      data: {
        title: dto.title,
        slug: dto.slug,
        description: dto.description,
        parentId: dto.parentId,
        displayOrder: dto.displayOrder,
        iconUrl: dto.iconUrl,
        isActive: dto.isActive,
      },
    });
  }

  private async assertValidParent(parentId: string) {
    const parent = await this.prisma.category.findUnique({
      where: { id: parentId },
      select: { parentId: true },
    });
    if (!parent) throw new BadRequestException(`Parent category '${parentId}' does not exist`);
    if (parent.parentId) throw new BadRequestException('Subcategories can only be one level deep');
  }
}
