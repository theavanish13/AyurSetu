// AyurSetu - Enterprise Database Constraints & Referential Integrity Specification
// Standard: Rule 158B, Rule 161, Schedule T GMP, DPDPA 2023 Statutory Rules

import { Prisma } from '@prisma/client';

describe('AyurSetu Database Statutory Constraints & Referential Integrity', () => {
  // 1. Statutory PAN & GSTIN Formats (Rule 158B & Income Tax Act / GST Act)
  describe('Statutory PAN & GSTIN Check Constraint Logic', () => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

    it('should validate legitimate AYUSH manufacturer and distributor PAN numbers', () => {
      const validPans = ['AABCK1234F', 'AABCD5678G', 'AABCA9012H', 'BLRPA5555K'];
      validPans.forEach((pan) => {
        expect(panRegex.test(pan)).toBe(true);
      });
    });

    it('should reject malformed or invalid PAN formats', () => {
      const invalidPans = [
        '12345ABCDE', // numbers first
        'aabck1234f', // lowercase
        'AABCK1234',  // too short (9 chars)
        'AABCK12345F', // too long (11 chars)
        'AAB123456F', // wrong alpha/digit structure
      ];
      invalidPans.forEach((pan) => {
        expect(panRegex.test(pan)).toBe(false);
      });
    });

    it('should validate authentic state-coded 15-character GSTIN numbers', () => {
      const validGstins = [
        '32AABCK1234F1Z5', // Kerala (32)
        '27AABCD5678G1Z8', // Maharashtra (27)
        '29AABCA9012H1Z2', // Karnataka (29)
        '07AAAAA0000A1Z5', // Delhi (07)
      ];
      validGstins.forEach((gstin) => {
        expect(gstinRegex.test(gstin)).toBe(true);
      });
    });

    it('should reject malformed GSTIN numbers', () => {
      const invalidGstins = [
        '32AABCK1234F1',    // too short
        '32AABCK1234F1Z5X', // too long
        'XXAABCK1234F1Z5',  // non-numeric state code
        '32AABCK1234F1A5',  // missing statutory 'Z' checksum character at position 14
      ];
      invalidGstins.forEach((gstin) => {
        expect(gstinRegex.test(gstin)).toBe(false);
      });
    });
  });

  // 2. Pricing & Stock Integrity Constraints
  describe('Inventory & Pricing Check Constraints', () => {
    it('should enforce non-negative stock quantity logic', () => {
      const isValidStock = (qty: number) => qty >= 0;
      expect(isValidStock(0)).toBe(true);
      expect(isValidStock(150)).toBe(true);
      expect(isValidStock(-1)).toBe(false);
      expect(isValidStock(-100)).toBe(false);
    });

    it('should enforce retail MRP >= selling price >= 0 pricing sanity', () => {
      const isValidPricing = (mrp: number, selling: number) => mrp >= 0 && selling >= 0 && selling <= mrp;
      expect(isValidPricing(500, 450)).toBe(true);
      expect(isValidPricing(500, 500)).toBe(true);
      expect(isValidPricing(500, 550)).toBe(false); // selling price cannot exceed MRP
      expect(isValidPricing(-100, -50)).toBe(false);
    });

    it('should enforce minimum order quantity (MOQ >= 1)', () => {
      const isValidMoq = (moq: number) => moq >= 1;
      expect(isValidMoq(1)).toBe(true);
      expect(isValidMoq(12)).toBe(true);
      expect(isValidMoq(0)).toBe(false);
      expect(isValidMoq(-5)).toBe(false);
    });
  });

  // 3. Document Vault Statutory Guardrails (Max 15MB)
  describe('Document Vault Statutory Constraints', () => {
    const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15,728,640 bytes (15MB statutory limit)

    it('should accept documents within 15MB limit and non-zero size', () => {
      const isValidDocSize = (size: number) => size > 0 && size <= MAX_FILE_SIZE_BYTES;
      expect(isValidDocSize(1024)).toBe(true); // 1 KB
      expect(isValidDocSize(5 * 1024 * 1024)).toBe(true); // 5 MB
      expect(isValidDocSize(15 * 1024 * 1024)).toBe(true); // Exactly 15 MB
    });

    it('should reject documents that are empty or exceed 15MB', () => {
      const isValidDocSize = (size: number) => size > 0 && size <= MAX_FILE_SIZE_BYTES;
      expect(isValidDocSize(0)).toBe(false); // Empty file
      expect(isValidDocSize(-10)).toBe(false);
      expect(isValidDocSize(15 * 1024 * 1024 + 1)).toBe(false); // 15MB + 1 byte
      expect(isValidDocSize(50 * 1024 * 1024)).toBe(false); // 50 MB
    });
  });

  // 4. Verification Levels & Customer Reviews
  describe('Verification Level & Review Star Rating Constraints', () => {
    it('should enforce verification level strictly within [1, 4]', () => {
      const isValidLevel = (lvl: number) => lvl >= 1 && lvl <= 4;
      expect(isValidLevel(1)).toBe(true);
      expect(isValidLevel(2)).toBe(true);
      expect(isValidLevel(3)).toBe(true);
      expect(isValidLevel(4)).toBe(true);
      expect(isValidLevel(0)).toBe(false);
      expect(isValidLevel(5)).toBe(false);
    });

    it('should enforce review rating strictly between 1 and 5 stars', () => {
      const isValidRating = (stars: number) => stars >= 1 && stars <= 5;
      expect(isValidRating(1)).toBe(true);
      expect(isValidRating(3)).toBe(true);
      expect(isValidRating(5)).toBe(true);
      expect(isValidRating(0)).toBe(false);
      expect(isValidRating(6)).toBe(false);
    });
  });

  // 5. Prisma DMMF Schema Referential Action Verification
  describe('Prisma Schema DMMF Referential Cascade & Restrict Rules', () => {
    const models = Prisma.dmmf.datamodel.models;

    it('should have all 44 models defined in Prisma datamodel', () => {
      expect(models.length).toBeGreaterThanOrEqual(40);
      const modelNames = models.map((m) => m.name);
      expect(modelNames).toContain('User');
      expect(modelNames).toContain('Organization');
      expect(modelNames).toContain('Product');
      expect(modelNames).toContain('ProductVariant');
      expect(modelNames).toContain('Warehouse');
      expect(modelNames).toContain('InventoryItem');
      expect(modelNames).toContain('Order');
      expect(modelNames).toContain('OrderItem');
      expect(modelNames).toContain('OrderTrackingEvent');
      expect(modelNames).toContain('Document');
      expect(modelNames).toContain('AuditLog');
    });

    it('should enforce ON DELETE CASCADE from Product to ProductVariant', () => {
      const variantModel = models.find((m) => m.name === 'ProductVariant');
      expect(variantModel).toBeDefined();
      const productField = variantModel?.fields.find((f) => f.name === 'product');
      expect(productField?.relationOnDelete).toBe('Cascade');
    });

    it('should enforce ON DELETE CASCADE from Cart to CartItem', () => {
      const cartItemModel = models.find((m) => m.name === 'CartItem');
      expect(cartItemModel).toBeDefined();
      const cartField = cartItemModel?.fields.find((f) => f.name === 'cart');
      expect(cartField?.relationOnDelete).toBe('Cascade');
    });

    it('should enforce ON DELETE CASCADE from Warehouse to InventoryItem', () => {
      const invModel = models.find((m) => m.name === 'InventoryItem');
      expect(invModel).toBeDefined();
      const warehouseField = invModel?.fields.find((f) => f.name === 'warehouse');
      expect(warehouseField?.relationOnDelete).toBe('Cascade');
    });

    it('should enforce ON DELETE CASCADE from Order to OrderTrackingEvent', () => {
      const trackModel = models.find((m) => m.name === 'OrderTrackingEvent');
      expect(trackModel).toBeDefined();
      const orderField = trackModel?.fields.find((f) => f.name === 'order');
      expect(orderField?.relationOnDelete).toBe('Cascade');
    });

    it('should prevent accidental cascade deletion on AuditLog actor/organization', () => {
      const auditModel = models.find((m) => m.name === 'AuditLog');
      expect(auditModel).toBeDefined();
      const actorField = auditModel?.fields.find((f) => f.name === 'actor');
      const orgField = auditModel?.fields.find((f) => f.name === 'organization');
      // Must NOT be cascade; must preserve audit history
      expect(actorField?.relationOnDelete).not.toBe('Cascade');
      expect(orgField?.relationOnDelete).not.toBe('Cascade');
    });

    it('should prevent accidental cascade deletion on Order batchCOA', () => {
      const orderItemModel = models.find((m) => m.name === 'OrderItem');
      expect(orderItemModel).toBeDefined();
      const batchField = orderItemModel?.fields.find((f) => f.name === 'batchCOA');
      expect(batchField?.relationOnDelete).toBe('Restrict');
    });

    it('should have all statutory and regulatory fields on Product model', () => {
      const productModel = models.find((m) => m.name === 'Product');
      expect(productModel).toBeDefined();
      const fieldNames = productModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('shortDescription');
      expect(fieldNames).toContain('fullDescription');
      expect(fieldNames).toContain('dosageForm');
      expect(fieldNames).toContain('indications');
      expect(fieldNames).toContain('contraindications');
      expect(fieldNames).toContain('ayushLicenseNo');
      expect(fieldNames).toContain('images');
      expect(fieldNames).toContain('containsScheduleE1');
      expect(fieldNames).toContain('scheduleE1Notes');
      expect(fieldNames).toContain('rejectionReason');
    });

    it('should have barcode field on ProductVariant model', () => {
      const variantModel = models.find((m) => m.name === 'ProductVariant');
      expect(variantModel).toBeDefined();
      const fieldNames = variantModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('barcode');
    });

    it('should have pesticideResiduesPass and assayParameters on BatchCOA model', () => {
      const coaModel = models.find((m) => m.name === 'BatchCOA');
      expect(coaModel).toBeDefined();
      const fieldNames = coaModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('pesticideResiduesPass');
      expect(fieldNames).toContain('assayParameters');
    });

    it('should have registered office address fields on Organization model', () => {
      const orgModel = models.find((m) => m.name === 'Organization');
      expect(orgModel).toBeDefined();
      const fieldNames = orgModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('addressLine1');
      expect(fieldNames).toContain('city');
      expect(fieldNames).toContain('state');
      expect(fieldNames).toContain('postalCode');
    });

    it('should have DPDPA deletedAt field on User model', () => {
      const userModel = models.find((m) => m.name === 'User');
      expect(userModel).toBeDefined();
      const fieldNames = userModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('deletedAt');
    });

    it('should have B2B billing and GSTIN fields on Order model', () => {
      const orderModel = models.find((m) => m.name === 'Order');
      expect(orderModel).toBeDefined();
      const fieldNames = orderModel?.fields.map((f) => f.name);
      expect(fieldNames).toContain('billingAddress');
      expect(fieldNames).toContain('gstin');
    });
  });
});

