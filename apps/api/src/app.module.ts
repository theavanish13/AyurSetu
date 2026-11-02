// AyurSetu Modular Monolith Root Application Module
// Standard: Zero-circular dependency topology across all 6 core business domains.

import { Module } from '@nestjs/common';
import { AppConfigModule } from './config';
import { PrismaModule } from './database/prisma.module';

// Core Infrastructure & System Modules
import { HealthModule } from './modules/health';
import { AuditModule } from './modules/audit';

// Domain 1: Identity, Authentication & Tenancy
import { AuthModule } from './modules/auth';
import { UsersModule } from './modules/users';
import { RolesModule } from './modules/roles';
import { PermissionsModule } from './modules/permissions';
import { OrganizationsModule } from './modules/organizations';
import { ManufacturersModule } from './modules/manufacturers';
import { DistributorsModule } from './modules/distributors';

// Domain 2: Regulatory Legal & Compliance
import { RegulatoryModule } from './modules/regulatory';
import { ServiceApplicationsModule } from './modules/service-applications';
import { CasesModule } from './modules/cases';
import { QuotationsModule } from './modules/quotations';

// Domain 3: Document Vault, Verification & Cloud Storage
import { DocumentsModule } from './modules/documents';
import { StorageModule } from './modules/storage';

// Domain 4: Product Catalogue & Warehouse Inventory
import { CategoriesModule } from './modules/categories';
import { ProductsModule } from './modules/products';
import { InventoryModule } from './modules/inventory';

// Domain 5: B2B Wholesale Procurement & Multi-Item RFQ
import { RfqModule } from './modules/rfq';

// Domain 6: Commerce, Fulfillment, Escrow & Payments
import { OrdersModule } from './modules/orders';
import { PaymentsModule } from './modules/payments';

// Communication, Operations & Admin Control
import { NotificationsModule } from './modules/notifications';
import { SupportModule } from './modules/support';
import { KnowledgeModule } from './modules/knowledge';
import { AdminModule } from './modules/admin';

// Background Job Queues & Worker Service (BullMQ)
import { QueuesModule } from './queues';

@Module({
  imports: [
    // Global Configuration & Database Persistence
    AppConfigModule,
    PrismaModule,
    QueuesModule,

    // Core System & Audit
    HealthModule,
    AuditModule,

    // Domain 1: Identity, Auth & Tenancy
    AuthModule,
    UsersModule,
    RolesModule,
    PermissionsModule,
    OrganizationsModule,
    ManufacturersModule,
    DistributorsModule,

    // Domain 2: Regulatory Legal & Compliance
    RegulatoryModule,
    ServiceApplicationsModule,
    CasesModule,
    QuotationsModule,

    // Domain 3: Document Vault & Verification
    DocumentsModule,
    StorageModule,

    // Domain 4: Product Catalogue & Warehouse Inventory
    CategoriesModule,
    ProductsModule,
    InventoryModule,

    // Domain 5: B2B Wholesale Procurement & Multi-Item RFQ
    RfqModule,

    // Domain 6: Commerce, Fulfillment, Escrow & Payments
    OrdersModule,
    PaymentsModule,

    // Communication, Operations & Admin Control
    NotificationsModule,
    SupportModule,
    KnowledgeModule,
    AdminModule,
  ],
})
export class AppModule {}
