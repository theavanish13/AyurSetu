import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import configuration from "./config/configuration";
import { PrismaModule } from "./database/prisma.module";
import { HealthModule } from "./modules/health/health.module";

// Domain Modules
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { RolesModule } from "./modules/roles/roles.module";
import { PermissionsModule } from "./modules/permissions/permissions.module";
import { OrganizationsModule } from "./modules/organizations/organizations.module";
import { ManufacturersModule } from "./modules/manufacturers/manufacturers.module";
import { DistributorsModule } from "./modules/distributors/distributors.module";
import { ConsultantsModule } from "./modules/consultants/consultants.module";
import { ProductsModule } from "./modules/products/products.module";
import { CategoriesModule } from "./modules/categories/categories.module";
import { InventoryModule } from "./modules/inventory/inventory.module";
import { CartModule } from "./modules/cart/cart.module";
import { WishlistModule } from "./modules/wishlist/wishlist.module";
import { OrdersModule } from "./modules/orders/orders.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { ShipmentsModule } from "./modules/shipments/shipments.module";
import { RegulatoryModule } from "./modules/regulatory/regulatory.module";
import { ServiceApplicationsModule } from "./modules/service-applications/service-applications.module";
import { CasesModule } from "./modules/cases/cases.module";
import { QuotationsModule } from "./modules/quotations/quotations.module";
import { DocumentsModule } from "./modules/documents/documents.module";
import { RfqModule } from "./modules/rfq/rfq.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { SupportModule } from "./modules/support/support.module";
import { CmsModule } from "./modules/cms/cms.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AuditModule } from "./modules/audit/audit.module";
import { AdminModule } from "./modules/admin/admin.module";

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
    ConsultantsModule,
    ProductsModule,
    CategoriesModule,
    InventoryModule,
    CartModule,
    WishlistModule,
    OrdersModule,
    PaymentsModule,
    ShipmentsModule,
    RegulatoryModule,
    ServiceApplicationsModule,
    CasesModule,
    QuotationsModule,
    DocumentsModule,
    RfqModule,
    NotificationsModule,
    SupportModule,
    CmsModule,
    AnalyticsModule,
    AuditModule,
    AdminModule,
  ],
})
export class AppModule {}
