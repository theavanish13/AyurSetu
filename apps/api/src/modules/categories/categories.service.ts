import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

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
}
