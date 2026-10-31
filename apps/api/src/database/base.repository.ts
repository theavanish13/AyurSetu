// AyurSetu Generic Base Repository
// Standard: Abstract repository pattern providing common CRUD, pagination, and multi-tenant scoping.

import { PrismaService } from './prisma.service';
import { PaginatedResult, PaginationParams } from './types';

export interface RepositoryModelDelegate<T, _CreateDto = any, _UpdateDto = any> {
  findUnique(args: { where: any; include?: any; select?: any }): Promise<T | null>;
  findFirst(args: { where?: any; include?: any; select?: any; orderBy?: any }): Promise<T | null>;
  findMany(args?: {
    where?: any;
    include?: any;
    select?: any;
    orderBy?: any;
    skip?: number;
    take?: number;
  }): Promise<T[]>;
  create(args: { data: any; include?: any; select?: any }): Promise<T>;
  update(args: { where: any; data: any; include?: any; select?: any }): Promise<T>;
  delete(args: { where: any }): Promise<T>;
  count(args?: { where?: any }): Promise<number>;
}

export abstract class BaseRepository<
  T extends { id: string },
  CreateDto = any,
  UpdateDto = any,
> {
  protected readonly tenantFieldName: string = 'organizationId';
  protected readonly supportsSoftDelete: boolean = true;

  constructor(
    protected readonly prisma: PrismaService,
    protected readonly model: RepositoryModelDelegate<T, CreateDto, UpdateDto>,
  ) {}

  /**
   * Helper to append multi-tenant scoping and soft-delete filters.
   */
  protected buildWhereClause(
    where: Record<string, any> = {},
    tenantId?: string,
    includeDeleted = false,
  ): Record<string, any> {
    const finalWhere = { ...where };

    if (tenantId) {
      finalWhere[this.tenantFieldName] = tenantId;
    }

    if (this.supportsSoftDelete && !includeDeleted) {
      finalWhere.deletedAt = null;
    }

    return finalWhere;
  }

  /**
   * Find record by primary key ID with tenant scoping.
   */
  async findById(
    id: string,
    tenantId?: string,
    include?: any,
  ): Promise<T | null> {
    const where = this.buildWhereClause({ id }, tenantId);
    return this.model.findFirst({ where, include });
  }

  /**
   * Find first matching record.
   */
  async findOne(
    filter: Record<string, any>,
    tenantId?: string,
    include?: any,
  ): Promise<T | null> {
    const where = this.buildWhereClause(filter, tenantId);
    return this.model.findFirst({ where, include });
  }

  /**
   * Find multiple matching records with pagination and sorting.
   */
  async findMany(options?: {
    where?: Record<string, any>;
    orderBy?: any;
    skip?: number;
    take?: number;
    include?: any;
    tenantId?: string;
    includeDeleted?: boolean;
  }): Promise<T[]> {
    const where = this.buildWhereClause(
      options?.where,
      options?.tenantId,
      options?.includeDeleted,
    );

    return this.model.findMany({
      where,
      orderBy: options?.orderBy,
      skip: options?.skip,
      take: options?.take,
      include: options?.include,
    });
  }

  /**
   * Find paginated records returning standard metadata envelope.
   */
  async findPaginated(
    params: PaginationParams & {
      where?: Record<string, any>;
      orderBy?: any;
      include?: any;
      tenantId?: string;
      includeDeleted?: boolean;
    },
  ): Promise<PaginatedResult<T>> {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(100, Math.max(1, params.limit || 10));
    const skip = (page - 1) * limit;

    const where = this.buildWhereClause(
      params.where,
      params.tenantId,
      params.includeDeleted,
    );

    const [total, data] = await Promise.all([
      this.model.count({ where }),
      this.model.findMany({
        where,
        skip,
        take: limit,
        orderBy: params.sortBy
          ? { [params.sortBy]: params.sortOrder || 'desc' }
          : params.orderBy || { createdAt: 'desc' },
        include: params.include,
      }),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  /**
   * Create a new record with tenant scoping.
   */
  async create(
    data: CreateDto,
    tenantId?: string,
    include?: any,
  ): Promise<T> {
    const entityData = { ...data } as any;
    if (tenantId) {
      entityData[this.tenantFieldName] = tenantId;
    }

    return this.model.create({
      data: entityData,
      include,
    });
  }

  /**
   * Update an existing record ensuring tenant ownership.
   */
  async update(
    id: string,
    data: UpdateDto,
    tenantId?: string,
    include?: any,
  ): Promise<T> {
    const existing = await this.findById(id, tenantId);
    if (!existing) {
      throw new Error(
        `Entity with ID "${id}" not found or unauthorized for tenant "${tenantId || 'global'}"`,
      );
    }

    return this.model.update({
      where: { id },
      data: { ...data, updatedAt: new Date() },
      include,
    });
  }

  /**
   * Soft-delete a record by setting deletedAt timestamp.
   */
  async softDelete(id: string, tenantId?: string): Promise<T> {
    const existing = await this.findById(id, tenantId);
    if (!existing) {
      throw new Error(
        `Entity with ID "${id}" not found or unauthorized for tenant "${tenantId || 'global'}"`,
      );
    }

    if (this.supportsSoftDelete) {
      return this.model.update({
        where: { id },
        data: { deletedAt: new Date() } as any,
      });
    }

    return this.model.delete({ where: { id } });
  }

  /**
   * Permanently hard-delete a record.
   */
  async hardDelete(id: string, tenantId?: string): Promise<T> {
    const existing = await this.findById(id, tenantId, true);
    if (!existing) {
      throw new Error(
        `Entity with ID "${id}" not found or unauthorized for tenant "${tenantId || 'global'}"`,
      );
    }

    return this.model.delete({ where: { id } });
  }

  /**
   * Check if a record exists matching the filter and tenant.
   */
  async exists(
    where: Record<string, any>,
    tenantId?: string,
  ): Promise<boolean> {
    const count = await this.count(where, tenantId);
    return count > 0;
  }

  /**
   * Count records matching filter with tenant scoping.
   */
  async count(
    where: Record<string, any> = {},
    tenantId?: string,
    includeDeleted = false,
  ): Promise<number> {
    const finalWhere = this.buildWhereClause(where, tenantId, includeDeleted);
    return this.model.count({ where: finalWhere });
  }
}

