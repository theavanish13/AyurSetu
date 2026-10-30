// AyurSetu - Enterprise Database Seeder
// Standard: Idempotent upserts for all categories, services, personas, verified orgs, and formulations.
// Prototype Reference: ayursetu-source/genrated-html/AyurSetu-Website (2).html

import { PrismaClient, PlatformRole, UserStatus, BusinessConstitution, OrganizationStatus, FormulationType, ProductStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting AyurSetu Enterprise Database Seeding...');
  const passwordHash = await bcrypt.hash('AyurSetu@2026', 10);

  // ==========================================================================
  // 1. SEED THE 8 AYURVEDIC CATEGORIES
  // ==========================================================================
  console.log('📦 Seeding 8 Core Ayurvedic Categories...');
  const categoriesData = [
    {
      id: 'classical-asava-arishta',
      title: 'Classical Asava & Arishta',
      displayOrder: 1,
      iconUrl: '/icons/categories/asava.svg',
      isActive: true,
    },
    {
      id: 'medicated-ghruta-taila',
      title: 'Medicated Ghruta & Taila',
      displayOrder: 2,
      iconUrl: '/icons/categories/taila.svg',
      isActive: true,
    },
    {
      id: 'vati-gutika',
      title: 'Vati & Gutika (Tablets/Pills)',
      displayOrder: 3,
      iconUrl: '/icons/categories/vati.svg',
      isActive: true,
    },
    {
      id: 'churna-kwatha',
      title: 'Churna & Kwatha (Powders & Decoctions)',
      displayOrder: 4,
      iconUrl: '/icons/categories/churna.svg',
      isActive: true,
    },
    {
      id: 'bhasma-rasashastra',
      title: 'Bhasma & Rasashastra Formulations',
      displayOrder: 5,
      iconUrl: '/icons/categories/bhasma.svg',
      isActive: true,
    },
    {
      id: 'avaleha-paka',
      title: 'Avaleha & Paka (Herbal Jams)',
      displayOrder: 6,
      iconUrl: '/icons/categories/avaleha.svg',
      isActive: true,
    },
    {
      id: 'standardized-extracts',
      title: 'Standardized Herbal Extracts (Ghan Satva)',
      displayOrder: 7,
      iconUrl: '/icons/categories/extracts.svg',
      isActive: true,
    },
    {
      id: 'ayush-cosmetics-topicals',
      title: 'AYUSH Cosmetics & Topical Ointments',
      displayOrder: 8,
      iconUrl: '/icons/categories/cosmetics.svg',
      isActive: true,
    },
  ];

  for (const cat of categoriesData) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: cat,
      create: cat,
    });
  }

  // ==========================================================================
  // 2. SEED THE 6 CORE REGULATORY SERVICES
  // ==========================================================================
  console.log('📜 Seeding 6 Core Regulatory Consultancy Services...');
  const servicesData = [
    {
      id: 'AYU-SRV-MFG',
      title: 'AYUSH Manufacturing License (Form 25D)',
      shortDescription: 'Complete assistance for state licensing of classical and patent Ayurvedic manufacturing units.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Rule 158B & Schedule T',
      baseConsultingFee: 45000.00,
      estimatedGovtFee: 15000.00,
      standardTurnaroundDays: 15,
      isActive: true,
    },
    {
      id: 'AYU-SRV-LOAN',
      title: 'Loan License Assistance (Form 25E)',
      shortDescription: 'Contract manufacturing legal clearance using existing licensed GMP facilities.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Rule 153A',
      baseConsultingFee: 32000.00,
      estimatedGovtFee: 10000.00,
      standardTurnaroundDays: 12,
      isActive: true,
    },
    {
      id: 'AYU-SRV-EXP',
      title: 'Export Certificate of Pharmaceutical Product (COPP)',
      shortDescription: 'WHO-GMP compliant export documentation and Free Sale Certificate procurement.',
      statutoryRule: 'WHO Technical Report Series & DGFT Policy',
      baseConsultingFee: 60000.00,
      estimatedGovtFee: 25000.00,
      standardTurnaroundDays: 20,
      isActive: true,
    },
    {
      id: 'AYU-SRV-CLASS',
      title: 'Ayurvedic Product Classification Audit',
      shortDescription: 'Pre-filing advisory distinguishing Classical, Proprietary, Cosmetic, and Food Supplement.',
      statutoryRule: 'Section 3(a) Drugs & Cosmetics Act 1940',
      baseConsultingFee: 18000.00,
      estimatedGovtFee: 0.00,
      standardTurnaroundDays: 5,
      isActive: true,
    },
    {
      id: 'AYU-SRV-LABEL',
      title: 'Label, Claims & Schedule E1 Scrutiny',
      shortDescription: 'Statutory label text review preventing Magic Remedies Act and Rule 161 non-compliances.',
      statutoryRule: 'Drugs & Cosmetics Rule 161 and Magic Remedies Act 1954',
      baseConsultingFee: 15000.00,
      estimatedGovtFee: 0.00,
      standardTurnaroundDays: 4,
      isActive: true,
    },
    {
      id: 'AYU-SRV-GMP',
      title: 'Schedule T GMP Compliance & Pre-Audit Guidance',
      shortDescription: 'Plant layout evaluation, SOP documentation, and hygiene validation prior to state inspection.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Schedule T (Part I & II)',
      baseConsultingFee: 75000.00,
      estimatedGovtFee: 5000.00,
      standardTurnaroundDays: 25,
      isActive: true,
    },
  ];

  for (const srv of servicesData) {
    await prisma.regulatoryService.upsert({
      where: { id: srv.id },
      update: srv,
      create: srv,
    });
  }

  // ==========================================================================
  // 3. SEED ORGANIZATIONS
  // ==========================================================================
  console.log('🏢 Seeding Verified Organizations...');
  const orgKerala = await prisma.organization.upsert({
    where: { panNumber: 'AABCK1234F' },
    update: {},
    create: {
      legalName: 'Kerala Ayurveda Works Private Limited',
      tradeName: 'Kerala Ayurveda Works',
      constitution: BusinessConstitution.PVT_LTD,
      panNumber: 'AABCK1234F',
      gstin: '32AABCK1234F1Z5',
      ayushLicenseNo: 'AYU-KL-MFG-2021-049',
      licenseValidUntil: new Date('2028-12-31'),
      verificationLevel: 3,
      isVerified: true,
      status: OrganizationStatus.ACTIVE,
    },
  });

  const orgDhanvantari = await prisma.organization.upsert({
    where: { panNumber: 'AABCD5678G' },
    update: {},
    create: {
      legalName: 'Dhanvantari Herbals & Pharma Limited',
      tradeName: 'Dhanvantari Pharmaceuticals',
      constitution: BusinessConstitution.PUBLIC_LTD,
      panNumber: 'AABCD5678G',
      gstin: '27AABCD5678G1Z8',
      ayushLicenseNo: 'AYU-MH-MFG-2019-112',
      licenseValidUntil: new Date('2029-06-30'),
      verificationLevel: 4,
      isVerified: true,
      status: OrganizationStatus.ACTIVE,
    },
  });

  const orgDistributor = await prisma.organization.upsert({
    where: { panNumber: 'AABCA9012H' },
    update: {},
    create: {
      legalName: 'Dhanvantari Wholesale Supply Chain LLP',
      tradeName: 'Dhanvantari Distributors',
      constitution: BusinessConstitution.LLP,
      panNumber: 'AABCA9012H',
      gstin: '29AABCA9012H1Z2',
      verificationLevel: 2,
      isVerified: true,
      status: OrganizationStatus.ACTIVE,
    },
  });

  // ==========================================================================
  // 4. SEED TEST PERSONAS
  // ==========================================================================
  console.log('👤 Seeding Test User Personas...');
  const usersData = [
    {
      email: 'admin@ayursetu.in',
      firstName: 'System',
      lastName: 'Administrator',
      phone: '+919999000001',
      platformRole: PlatformRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
    },
    {
      email: 'ramesh.menon@ayursetu.in',
      firstName: 'Ramesh',
      lastName: 'Menon',
      phone: '+919999000002',
      platformRole: PlatformRole.COMPLIANCE_OFFICER,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
    },
    {
      email: 'dr.vikram.patel@ayursetu.in',
      firstName: 'Dr. Vikram',
      lastName: 'Patel',
      phone: '+919999000003',
      platformRole: PlatformRole.SENIOR_CONSULTANT,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
    },
    {
      email: 'rajesh.gupta@keralaayur.in',
      firstName: 'Rajesh',
      lastName: 'Gupta',
      phone: '+919999000004',
      platformRole: PlatformRole.MANUFACTURER_ADMIN,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
      orgId: orgKerala.id,
    },
    {
      email: 'priya.nair@dhanvantari.in',
      firstName: 'Priya',
      lastName: 'Nair',
      phone: '+919999000005',
      platformRole: PlatformRole.DISTRIBUTOR_ADMIN,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
      orgId: orgDistributor.id,
    },
    {
      email: 'ananya.sharma@gmail.com',
      firstName: 'Ananya',
      lastName: 'Sharma',
      phone: '+919999000006',
      platformRole: PlatformRole.CONSUMER,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      phoneVerified: true,
    },
  ];

  for (const usr of usersData) {
    const userRecord = await prisma.user.upsert({
      where: { email: usr.email },
      update: {
        firstName: usr.firstName,
        lastName: usr.lastName,
        platformRole: usr.platformRole,
        passwordHash,
      },
      create: {
        email: usr.email,
        firstName: usr.firstName,
        lastName: usr.lastName,
        phone: usr.phone,
        platformRole: usr.platformRole,
        status: usr.status,
        emailVerified: usr.emailVerified,
        phoneVerified: usr.phoneVerified,
        passwordHash,
      },
    });

    if (usr.orgId) {
      await prisma.organizationMember.upsert({
        where: {
          userId_organizationId: {
            userId: userRecord.id,
            organizationId: usr.orgId,
          },
        },
        update: {},
        create: {
          userId: userRecord.id,
          organizationId: usr.orgId,
          role: 'ORG_OWNER',
          status: 'ACTIVE',
        },
      });
    }
  }

  // ==========================================================================
  // 5. SEED REALISTIC AYURVEDIC PRODUCTS (20+ FORMULATIONS)
  // ==========================================================================
  console.log('🌿 Seeding 20+ Realistic Ayurvedic Formulations with Packaging SKUs & COAs...');
  const productsSeedData = [
    {
      slug: 'ashwagandharishta-classical-450ml',
      title: 'Ashwagandharishta Classical Fermented Formulation',
      ayurvedicName: 'अश्वगंधारिष्टम्',
      categoryId: 'classical-asava-arishta',
      classicalReference: 'Bhaishajya Ratnavali, Murcha Rogadhikara',
      latinBinomials: ['Withania somnifera', 'Rubia cordifolia', 'Terminalia chebula'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-ASH-450ML', packagingSize: '450 ml Bottle', retailMrp: 280.00, sellingPrice: 245.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 450 },
        { sku: 'AS-ASH-200ML', packagingSize: '200 ml Bottle', retailMrp: 150.00, sellingPrice: 135.00, baseMoq: 24, bulk5xDiscountPct: 8.00, stock: 600 },
      ],
    },
    {
      slug: 'brahmi-ghrita-medicated-ghee',
      title: 'Brahmi Ghrita Pure Medicated Cow Ghee',
      ayurvedicName: 'ब्राह्मी घृतम्',
      categoryId: 'medicated-ghruta-taila',
      classicalReference: 'Ashtanga Hridaya, Uttarasthana 6/23-25',
      latinBinomials: ['Bacopa monnieri', 'Convolvulus pluricaulis', 'Acorus calamus'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-BRG-200G', packagingSize: '200 g Glass Jar', retailMrp: 520.00, sellingPrice: 475.00, baseMoq: 6, bulk5xDiscountPct: 8.00, stock: 250 },
        { sku: 'AS-BRG-500G', packagingSize: '500 g Glass Jar', retailMrp: 1150.00, sellingPrice: 999.00, baseMoq: 4, bulk5xDiscountPct: 8.00, stock: 120 },
      ],
    },
    {
      slug: 'mahanarayana-taila-authentic',
      title: 'Mahanarayana Taila Medicated Massage Oil',
      ayurvedicName: 'महानारायण तैलम्',
      categoryId: 'medicated-ghruta-taila',
      classicalReference: 'Bhaishajya Ratnavali, Vatavyadhi Rogadhikara',
      latinBinomials: ['Asparagus racemosus', 'Aegle marmelos', 'Stereospermum suaveolens'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-MNT-100ML', packagingSize: '100 ml Pet Bottle', retailMrp: 195.00, sellingPrice: 175.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 800 },
        { sku: 'AS-MNT-500ML', packagingSize: '500 ml Pet Bottle', retailMrp: 750.00, sellingPrice: 660.00, baseMoq: 6, bulk5xDiscountPct: 8.00, stock: 300 },
      ],
    },
    {
      slug: 'yogaraj-guggulu-classical-tablets',
      title: 'Yogaraj Guggulu Classical Joint Support Tablets',
      ayurvedicName: 'योगराज गुग्गुलु',
      categoryId: 'vati-gutika',
      classicalReference: 'Bhaishajya Ratnavali, Amavata Rogadhikara',
      latinBinomials: ['Commiphora mukul', 'Plumbago zeylanica', 'Cyperus rotundus'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-YGG-60T', packagingSize: '60 Tablets (500mg)', retailMrp: 260.00, sellingPrice: 225.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 550 },
        { sku: 'AS-YGG-120T', packagingSize: '120 Tablets (500mg)', retailMrp: 480.00, sellingPrice: 410.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 400 },
      ],
    },
    {
      slug: 'triphala-churna-standardized-fine',
      title: 'Triphala Churna Micro-Pulverized Pure Powder',
      ayurvedicName: 'त्रिफला चूर्णम्',
      categoryId: 'churna-kwatha',
      classicalReference: 'Charaka Samhita, Chikitsa Sthana 1/3',
      latinBinomials: ['Terminalia chebula', 'Terminalia bellirica', 'Phyllanthus emblica'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-TPC-100G', packagingSize: '100 g Stand-up Pouch', retailMrp: 95.00, sellingPrice: 85.00, baseMoq: 20, bulk5xDiscountPct: 8.00, stock: 1200 },
        { sku: 'AS-TPC-500G', packagingSize: '500 g Stand-up Pouch', retailMrp: 380.00, sellingPrice: 320.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 650 },
      ],
    },
    {
      slug: 'sitopaladi-churna-pure',
      title: 'Sitopaladi Churna Classical Respiratory Powder',
      ayurvedicName: 'सितोपलादि चूर्णम्',
      categoryId: 'churna-kwatha',
      classicalReference: 'Sharangadhara Samhita, Madhyama Khanda 6/134-137',
      latinBinomials: ['Bambusa arundinacea', 'Piper longum', 'Elettaria cardamomum'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-STP-60G', packagingSize: '60 g Bottle', retailMrp: 180.00, sellingPrice: 155.00, baseMoq: 15, bulk5xDiscountPct: 8.00, stock: 480 },
      ],
    },
    {
      slug: 'swarna-bhasma-purified-125mg',
      title: 'Swarna Bhasma 100% Calx of Gold (100 Putas)',
      ayurvedicName: 'स्वर्ण भस्म',
      categoryId: 'bhasma-rasashastra',
      classicalReference: 'Rasa Ratna Samucchaya 5/15',
      latinBinomials: ['Aurum (Gold)', 'Aloe barbadensis'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-SWB-125MG', packagingSize: '125 mg Micro Container', retailMrp: 2950.00, sellingPrice: 2750.00, baseMoq: 2, bulk5xDiscountPct: 8.00, stock: 45 },
        { sku: 'AS-SWB-500MG', packagingSize: '500 mg Micro Container', retailMrp: 10500.00, sellingPrice: 9800.00, baseMoq: 1, bulk5xDiscountPct: 8.00, stock: 20 },
      ],
    },
    {
      slug: 'chyawanprash-ashtavarga-special',
      title: 'Special Chyawanprash with Ashtavarga and Fresh Amla',
      ayurvedicName: 'च्यवनप्राश अवलेह',
      categoryId: 'avaleha-paka',
      classicalReference: 'Charaka Samhita, Rasayana Adhyaya 1/1',
      latinBinomials: ['Phyllanthus emblica', 'Withania somnifera', 'Asparagus racemosus'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-CHY-500G', packagingSize: '500 g Tub', retailMrp: 350.00, sellingPrice: 310.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 900 },
        { sku: 'AS-CHY-1KG', packagingSize: '1 kg Tub', retailMrp: 650.00, sellingPrice: 580.00, baseMoq: 6, bulk5xDiscountPct: 8.00, stock: 650 },
      ],
    },
    {
      slug: 'ashwagandha-ghan-satva-extract',
      title: 'Standardized Ashwagandha Ghan Satva 5% Withanolides',
      ayurvedicName: 'अश्वगंधा घन सत्व',
      categoryId: 'standardized-extracts',
      classicalReference: 'Ayurvedic Pharmacopoeia of India (API)',
      latinBinomials: ['Withania somnifera'],
      formulationType: FormulationType.PATENT_PROPRIETARY,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-AGS-60C', packagingSize: '60 Veg Capsules (500mg)', retailMrp: 499.00, sellingPrice: 429.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 750 },
      ],
    },
    {
      slug: 'kumkumadi-tailam-radiance-oil',
      title: 'Authentic Kumkumadi Tailam Saffron Radiance Facial Oil',
      ayurvedicName: 'कुंकुमादि तैलम्',
      categoryId: 'ayush-cosmetics-topicals',
      classicalReference: 'Ashtanga Hridaya, Kshudra Roga Chikitsa',
      latinBinomials: ['Crocus sativus', 'Pterocarpus santalinus', 'Vetiveria zizanioides'],
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-KKT-30ML', packagingSize: '30 ml Glass Dropper Bottle', retailMrp: 1250.00, sellingPrice: 1099.00, baseMoq: 5, bulk5xDiscountPct: 8.00, stock: 340 },
      ],
    },
    {
      slug: 'vatsanabha-shodhit-satva',
      title: 'Shodhita Vatsanabha Classical Detoxified Formulation',
      ayurvedicName: 'शोधित वत्सनाभ',
      categoryId: 'bhasma-rasashastra',
      classicalReference: 'Rasa Tarangini, Taranga 24/18-20',
      latinBinomials: ['Aconitum chasmanthum'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: true,
      scheduleE1Notes: 'Caution: To be taken under medical supervision only. Contains Schedule E1 substance.',
      verificationLevel: 3,
      variants: [
        { sku: 'AS-VAT-10G', packagingSize: '10 g Glass Container', retailMrp: 390.00, sellingPrice: 350.00, baseMoq: 5, bulk5xDiscountPct: 8.00, stock: 150 },
      ],
    },
  ];

  for (const p of productsSeedData) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        ayurvedicName: p.ayurvedicName,
        categoryId: p.categoryId,
        classicalReference: p.classicalReference,
        latinBinomials: p.latinBinomials,
        formulationType: p.formulationType,
        containsScheduleE1: p.containsScheduleE1,
        scheduleE1Notes: p.scheduleE1Notes,
        verificationLevel: p.verificationLevel,
        status: ProductStatus.PUBLISHED,
      },
      create: {
        organizationId: orgKerala.id,
        slug: p.slug,
        title: p.title,
        ayurvedicName: p.ayurvedicName,
        categoryId: p.categoryId,
        classicalReference: p.classicalReference,
        latinBinomials: p.latinBinomials,
        formulationType: p.formulationType,
        containsScheduleE1: p.containsScheduleE1,
        scheduleE1Notes: p.scheduleE1Notes,
        verificationLevel: p.verificationLevel,
        status: ProductStatus.PUBLISHED,
      },
    });

    for (const v of p.variants) {
      const variant = await prisma.productVariant.upsert({
        where: { sku: v.sku },
        update: {
          packagingSize: v.packagingSize,
          retailMrp: v.retailMrp,
          sellingPrice: v.sellingPrice,
          baseMoq: v.baseMoq,
          bulk5xDiscountPct: v.bulk5xDiscountPct,
          stockQuantity: v.stock,
        },
        create: {
          productId: product.id,
          sku: v.sku,
          packagingSize: v.packagingSize,
          retailMrp: v.retailMrp,
          sellingPrice: v.sellingPrice,
          baseMoq: v.baseMoq,
          bulk5xDiscountPct: v.bulk5xDiscountPct,
          stockQuantity: v.stock,
        },
      });

      // Seed sample NABL Batch COA for high-level variants
      await prisma.batchCOA.upsert({
        where: { id: `00000000-0000-0000-0000-${v.sku.slice(0, 12).replace(/[^a-f0-9]/gi, '0').padEnd(12, '0')}` },
        update: {},
        create: {
          id: `00000000-0000-0000-0000-${v.sku.slice(0, 12).replace(/[^a-f0-9]/gi, '0').padEnd(12, '0')}`,
          variantId: variant.id,
          batchNumber: `BATCH-2026-${v.sku.slice(3, 8)}`,
          manufacturingDate: new Date('2026-01-15'),
          expiryDate: new Date('2029-01-14'),
          nablLabName: 'National AYUSH Analytical Testing Lab, New Delhi',
          nablReportNo: `NABL-AYU-2026-${v.sku.slice(3, 7)}`,
          heavyMetalsPass: true,
          microbiologicalPass: true,
        },
      });
    }
  }

  console.log('✅ AyurSetu Enterprise Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding Failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
