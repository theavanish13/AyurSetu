import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { PrismaModule } from './database/prisma.module';
import { HealthModule } from './modules/health/health.module';

// Domain Modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { OrganizationsModule } from './modules/organizations/organizations.module';
import { ManufacturersModule } from './modules/manufacturers/manufacturers.module';
import { DistributorsModule } from './modules/distributors/distributors.module';
import { ProductsModule } from './modules/products/products.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { OrdersModule } from './modules/orders/orders.module';
import { RegulatoryModule } from './modules/regulatory/regulatory.module';
import { ServiceApplicationsModule } from './modules/service-applications/service-applications.module';
import { CasesModule } from './modules/cases/cases.module';
import { QuotationsModule } from './modules/quotations/quotations.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { RfqModule } from './modules/rfq/rfq.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { SupportModule } from './modules/support/support.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    PrismaModule,
    HealthModule,

    // Core Domain Registrations
    AuthModule,
    UsersModule,
    RolesModule,
    PermissionsModule,
    OrganizationsModule,
    ManufacturersModule,
    DistributorsModule,
    ProductsModule,
    CategoriesModule,
    InventoryModule,
    OrdersModule,
    RegulatoryModule,
    ServiceApplicationsModule,
    CasesModule,
    QuotationsModule,
    DocumentsModule,
    RfqModule,
    NotificationsModule,
    SupportModule,
    AdminModule,
  ],
})
export class AppModule {}
