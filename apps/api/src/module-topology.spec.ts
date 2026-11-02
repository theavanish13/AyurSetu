// AyurSetu - Module Topology & Boundary Architecture Specification
// Task: AYU-BE-001-05 - Ensures zero circular dependencies and enforces module boundaries.

import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from './app.module';

// Controllers across all 6 core business domains
import { HealthController } from './modules/health';
import { AuditController } from './modules/audit';
import { AuthController } from './modules/auth';
import { UsersController } from './modules/users';
import { RolesController } from './modules/roles';
import { PermissionsController } from './modules/permissions';
import { OrganizationsController } from './modules/organizations';
import { ManufacturersController } from './modules/manufacturers';
import { DistributorsController } from './modules/distributors';
import { RegulatoryController } from './modules/regulatory';
import { ServiceApplicationsController } from './modules/service-applications';
import { CasesController } from './modules/cases';
import { QuotationsController } from './modules/quotations';
import { DocumentsController } from './modules/documents';
import { CategoriesController } from './modules/categories';
import { ProductsController } from './modules/products';
import { InventoryController } from './modules/inventory';
import { RfqController } from './modules/rfq';
import { OrdersController } from './modules/orders';
import { PaymentsController } from './modules/payments';
import { NotificationsController } from './modules/notifications';
import { SupportController } from './modules/support';
import { KnowledgeController } from './modules/knowledge';
import { AdminController } from './modules/admin';
import { StorageController, StorageService } from './modules/storage';
import { QueuesService } from './queues';

// Services
import { PaymentsService } from './modules/payments';
import { AuditService } from './modules/audit';
import { OrdersService } from './modules/orders';
import { ProductsService } from './modules/products';

import * as fs from 'fs';
import * as path from 'path';

describe('AyurSetu NestJS Modular Monolith Topology (AYU-BE-001)', () => {
  let appModule: TestingModule;

  beforeAll(async () => {
    appModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
  });

  afterAll(async () => {
    if (appModule) {
      await appModule.close();
    }
  });

  describe('1. AppModule Compilation & Zero Circular Dependencies (AYU-BE-001-02)', () => {
    it('should successfully compile AppModule with all 23 domain modules wired', () => {
      expect(appModule).toBeDefined();
    });
  });

  describe('2. Resolution of All Domain Controllers from IoC Container (AYU-BE-001-01)', () => {
    const controllers = [
      { name: 'HealthController', token: HealthController },
      { name: 'AuditController', token: AuditController },
      { name: 'AuthController', token: AuthController },
      { name: 'UsersController', token: UsersController },
      { name: 'RolesController', token: RolesController },
      { name: 'PermissionsController', token: PermissionsController },
      { name: 'OrganizationsController', token: OrganizationsController },
      { name: 'ManufacturersController', token: ManufacturersController },
      { name: 'DistributorsController', token: DistributorsController },
      { name: 'RegulatoryController', token: RegulatoryController },
      { name: 'ServiceApplicationsController', token: ServiceApplicationsController },
      { name: 'CasesController', token: CasesController },
      { name: 'QuotationsController', token: QuotationsController },
      { name: 'DocumentsController', token: DocumentsController },
      { name: 'CategoriesController', token: CategoriesController },
      { name: 'ProductsController', token: ProductsController },
      { name: 'InventoryController', token: InventoryController },
      { name: 'RfqController', token: RfqController },
      { name: 'OrdersController', token: OrdersController },
      { name: 'PaymentsController', token: PaymentsController },
      { name: 'NotificationsController', token: NotificationsController },
      { name: 'SupportController', token: SupportController },
      { name: 'KnowledgeController', token: KnowledgeController },
      { name: 'AdminController', token: AdminController },
      { name: 'StorageController', token: StorageController },
    ];

    controllers.forEach(({ name, token }) => {
      it(`should resolve ${name} from DI container`, () => {
        const instance = appModule.get(token);
        expect(instance).toBeDefined();
      });
    });
  });

  describe('3. Resolution of Domain Services (AYU-BE-001-02)', () => {
    it('should resolve PaymentsService from DI container', () => {
      const service = appModule.get(PaymentsService);
      expect(service).toBeDefined();
      expect(service.findAll()).toContain('payments');
    });

    it('should resolve AuditService from DI container', () => {
      const service = appModule.get(AuditService);
      expect(service).toBeDefined();
      expect(service.findAll()).toContain('forensic audit logs');
    });

    it('should resolve OrdersService and ProductsService', () => {
      expect(appModule.get(OrdersService)).toBeDefined();
      expect(appModule.get(ProductsService)).toBeDefined();
      expect(appModule.get(StorageService)).toBeDefined();
      expect(appModule.get(QueuesService)).toBeDefined();
    });
  });

  describe('4. Architectural Module Boundary Enforcement (AYU-BE-001-05)', () => {
    it('should verify no module imports deep internal files of other modules', () => {
      const modulesDir = path.resolve(__dirname, 'modules');
      const domainFolders = fs.readdirSync(modulesDir).filter((file) => {
        return fs.statSync(path.join(modulesDir, file)).isDirectory();
      });

      expect(domainFolders.length).toBeGreaterThanOrEqual(20);

      const illegalCrossModuleImports: string[] = [];

      domainFolders.forEach((domain) => {
        const domainPath = path.join(modulesDir, domain);
        const files = getAllTsFiles(domainPath);

        files.forEach((file) => {
          // Exclude spec/test files which might mock neighboring components
          if (file.endsWith('.spec.ts')) return;

          const content = fs.readFileSync(file, 'utf-8');
          domainFolders.forEach((otherDomain) => {
            if (otherDomain === domain) return;

            // Pattern checking for illegal deep relative imports into another domain's internal folders
            const deepImportPattern = new RegExp(`from\\s+['"](\\.\\./)+${otherDomain}/(dto|entities)/.*['"]`, 'g');
            if (deepImportPattern.test(content)) {
              illegalCrossModuleImports.push(
                `${path.relative(modulesDir, file)} performs unauthorized internal import from ${otherDomain}`
              );
            }
          });
        });
      });

      expect(illegalCrossModuleImports).toEqual([]);
    });
  });
});

function getAllTsFiles(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllTsFiles(fullPath));
    } else if (file.endsWith('.ts')) {
      results.push(fullPath);
    }
  });
  return results;
}
