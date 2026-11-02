// AyurSetu - Enterprise Database Seeder
// Standard: Idempotent upserts for all categories, services, personas, verified orgs, warehouses, and 24 classical formulations.
// Prototype Reference: ayursetu-source/genrated-html/AyurSetu-Website (2).html

import { PrismaClient, PlatformRole, UserStatus, BusinessConstitution, OrganizationStatus, FormulationType, ProductStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { seedKnowledge } from './knowledge-seed';

const prisma = new PrismaClient();

function generateEan13(sku: string): string {
  let hash = 0;
  for (let i = 0; i < sku.length; i++) {
    hash = (hash * 31 + sku.charCodeAt(i)) >>> 0;
  }
  const raw12 = `890${String(hash).padStart(9, '0').slice(0, 9)}`;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(raw12[i], 10) * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  return `${raw12}${checkDigit}`;
}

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
      slug: 'classical-asava-arishta',
      title: 'Classical Asava & Arishta',
      description: 'Authentic classical naturally fermented biomedical liquid formulations.',
      displayOrder: 1,
      iconUrl: '/icons/categories/asava.svg',
      isActive: true,
    },
    {
      id: 'medicated-ghruta-taila',
      slug: 'medicated-ghruta-taila',
      title: 'Medicated Ghruta & Taila',
      description: 'Lipid-soluble medicated cow ghee and sesame oils for internal and external therapies.',
      displayOrder: 2,
      iconUrl: '/icons/categories/taila.svg',
      isActive: true,
    },
    {
      id: 'vati-gutika',
      slug: 'vati-gutika',
      title: 'Vati & Gutika (Tablets/Pills)',
      description: 'Compressed herbal pills and classical guggulu rasayanas.',
      displayOrder: 3,
      iconUrl: '/icons/categories/vati.svg',
      isActive: true,
    },
    {
      id: 'churna-kwatha',
      slug: 'churna-kwatha',
      title: 'Churna & Kwatha (Powders & Decoctions)',
      description: 'Micro-pulverized herbal powders and coarse decoctions.',
      displayOrder: 4,
      iconUrl: '/icons/categories/churna.svg',
      isActive: true,
    },
    {
      id: 'bhasma-rasashastra',
      slug: 'bhasma-rasashastra',
      title: 'Bhasma & Rasashastra Formulations',
      description: 'Purified mineral, metal calces and herbomineral nano-compounds.',
      displayOrder: 5,
      iconUrl: '/icons/categories/bhasma.svg',
      isActive: true,
    },
    {
      id: 'avaleha-paka',
      slug: 'avaleha-paka',
      title: 'Avaleha & Paka (Herbal Jams)',
      description: 'Nutritive semi-solid herbal electuaries and confections.',
      displayOrder: 6,
      iconUrl: '/icons/categories/avaleha.svg',
      isActive: true,
    },
    {
      id: 'standardized-extracts',
      slug: 'standardized-extracts',
      title: 'Standardized Herbal Extracts (Ghan Satva)',
      description: 'Aqueous dried extracts standardized to statutory biomarker percentages.',
      displayOrder: 7,
      iconUrl: '/icons/categories/extracts.svg',
      isActive: true,
    },
    {
      id: 'ayush-cosmetics-topicals',
      slug: 'ayush-cosmetics-topicals',
      title: 'AYUSH Cosmetics & Topical Ointments',
      description: 'Therapeutic and beautifying herbal skin and hair care topicals.',
      displayOrder: 8,
      iconUrl: '/icons/categories/cosmetics.svg',
      isActive: true,
    },
    // Commercial Prototype Marketplace Categories
    {
      id: 'ayurvedic-medicines',
      slug: 'ayurvedic-medicines',
      title: 'Ayurvedic Medicines',
      description: 'Classical and proprietary Ayurvedic medicines licensed under Drugs & Cosmetics Rules.',
      displayOrder: 9,
      iconUrl: '/icons/categories/medicines.svg',
      isActive: true,
    },
    {
      id: 'herbal-supplements',
      slug: 'herbal-supplements',
      title: 'Herbal Supplements',
      description: 'Standardized herbal dietary supplements and botanical vitality boosters.',
      displayOrder: 10,
      iconUrl: '/icons/categories/supplements.svg',
      isActive: true,
    },
    {
      id: 'ayurvedic-oils',
      slug: 'ayurvedic-oils',
      title: 'Ayurvedic Oils',
      description: 'Authentic tailas, thailams and medicated herbal hair and body oils.',
      displayOrder: 11,
      iconUrl: '/icons/categories/oils.svg',
      isActive: true,
    },
    {
      id: 'personal-care-cosmetics',
      slug: 'personal-care-cosmetics',
      title: 'Personal Care & Cosmetics',
      description: 'Pure Ayurvedic skin care, ubtans, botanical face washes and herbal creams.',
      displayOrder: 12,
      iconUrl: '/icons/categories/personal-care.svg',
      isActive: true,
    },
    {
      id: 'pain-relief-products',
      slug: 'pain-relief-products',
      title: 'Pain Relief Products',
      description: 'Classical liniments, joint pain relief balms and herbal analgesic oils.',
      displayOrder: 13,
      iconUrl: '/icons/categories/pain-relief.svg',
      isActive: true,
    },
    {
      id: 'oral-care',
      slug: 'oral-care',
      title: 'Oral Care',
      description: 'Ayurvedic toothpastes, tooth powders, and botanical gum astringents.',
      displayOrder: 14,
      iconUrl: '/icons/categories/oral-care.svg',
      isActive: true,
    },
    {
      id: 'womens-wellness',
      slug: 'womens-wellness',
      title: "Women's Wellness",
      description: 'Hormonal balance, post-natal rasayanas and classical Ayurvedic female tonic formulations.',
      displayOrder: 15,
      iconUrl: '/icons/categories/womens-wellness.svg',
      isActive: true,
    },
    {
      id: 'health-wellness',
      slug: 'health-wellness',
      title: 'Health & Wellness',
      description: 'Immunity kits, daily wellness formulations, and seasonal rasayanas.',
      displayOrder: 16,
      iconUrl: '/icons/categories/wellness.svg',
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
      title: 'Loan License & Third-Party Manufacturing (Form 25E)',
      shortDescription: 'Contract manufacturing approvals and loan licensing compliance verification across state boundaries.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Rule 153A',
      baseConsultingFee: 35000.00,
      estimatedGovtFee: 10000.00,
      standardTurnaroundDays: 12,
      isActive: true,
    },
    {
      id: 'AYU-SRV-GMP',
      title: 'Schedule T GMP Audit & Compliance Certification',
      shortDescription: 'On-site factory audit preparation, batch record SOPs, and Schedule T GMP compliance audit readiness.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Schedule T Good Manufacturing Practices',
      baseConsultingFee: 55000.00,
      estimatedGovtFee: 5000.00,
      standardTurnaroundDays: 20,
      isActive: true,
    },
    {
      id: 'AYU-SRV-PROD-APP',
      title: 'Product Permission & Classical Formulation Approval',
      shortDescription: 'Statutory approval for new Ayurvedic proprietary medicines and classical texts cross-referencing.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Rule 158B Table 1 & Table 2',
      baseConsultingFee: 25000.00,
      estimatedGovtFee: 3000.00,
      standardTurnaroundDays: 10,
      isActive: true,
    },
    {
      id: 'AYU-SRV-EXP-FSC',
      title: 'Free Sale Certificate (FSC) & CoPP for Global Export',
      shortDescription: 'Certificate of Pharmaceutical Product (CoPP) and Free Sale Certificates for WHO-GMP exports.',
      statutoryRule: 'Ministry of AYUSH Export Guidelines & WHO Guidelines for Herbal Medicines',
      baseConsultingFee: 40000.00,
      estimatedGovtFee: 12000.00,
      standardTurnaroundDays: 14,
      isActive: true,
    },
    {
      id: 'AYU-SRV-LABEL',
      title: 'Statutory Label Claims & Rule 161 Compliance Audit',
      shortDescription: 'Vetting packaging artwork, ingredient listings, cautionary statements, and Magic Remedies Act compliance.',
      statutoryRule: 'Drugs and Cosmetics Rules 1945, Rule 161 & DMR Act 1954',
      baseConsultingFee: 18000.00,
      estimatedGovtFee: 0.00,
      standardTurnaroundDays: 5,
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
  // 3. SEED ORGANIZATIONS & WAREHOUSES
  // ==========================================================================
  console.log('🏢 Seeding Verified Organizations & Warehouses...');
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
      addressLine1: 'Plot 45, Aluva Industrial Development Area',
      city: 'Kochi',
      state: 'Kerala',
      postalCode: '683101',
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
      addressLine1: 'Gala 12, Dhanvantari Industrial Park, MIDC',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411018',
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
      addressLine1: 'Building B3, Indian Logistics Park, Mankoli',
      city: 'Bhiwandi',
      state: 'Maharashtra',
      postalCode: '421302',
      verificationLevel: 2,
      isVerified: true,
      status: OrganizationStatus.ACTIVE,
    },
  });

  // Seed Warehouses
  const warehouseKerala = await prisma.warehouse.upsert({
    where: {
      organizationId_code: {
        organizationId: orgKerala.id,
        code: 'WH-KL-001',
      },
    },
    update: {},
    create: {
      organizationId: orgKerala.id,
      code: 'WH-KL-001',
      name: 'Kerala Central Ayurvedic Logistics Hub',
      addressLine1: 'Plot 45, Aluva Industrial Development Area',
      addressLine2: 'Near Periyar River Bridge',
      city: 'Kochi',
      state: 'Kerala',
      postalCode: '683101',
      contactName: 'K. Unnikrishnan',
      contactPhone: '+919847001122',
      isActive: true,
    },
  });

  await prisma.warehouse.upsert({
    where: {
      organizationId_code: {
        organizationId: orgDistributor.id,
        code: 'WH-MH-001',
      },
    },
    update: {},
    create: {
      organizationId: orgDistributor.id,
      code: 'WH-MH-001',
      name: 'Dhanvantari Western Regional Distribution Hub',
      addressLine1: 'Building B3, Indian Logistics Park, Mankoli',
      city: 'Bhiwandi',
      state: 'Maharashtra',
      postalCode: '421302',
      contactName: 'Nitin Sawant',
      contactPhone: '+919820003344',
      isActive: true,
    },
  });

  // ==========================================================================
  // 3b. SEED VERIFIED & UNVERIFIED BRANDS
  // ==========================================================================
  console.log('🏷️ Seeding Verified & Marketplace Brands...');
  const brandsData = [
    { name: 'Himalaya Wellness', slug: 'himalaya-wellness', isVerified: true, organizationId: orgKerala.id },
    { name: 'Kerala Ayurveda', slug: 'kerala-ayurveda', isVerified: true, organizationId: orgKerala.id },
    { name: 'Biotique', slug: 'biotique', isVerified: true, organizationId: orgDhanvantari.id },
    { name: 'Patanjali', slug: 'patanjali', isVerified: true, organizationId: orgDhanvantari.id },
    { name: 'Dabur', slug: 'dabur', isVerified: true, organizationId: orgKerala.id },
    { name: 'Zandu', slug: 'zandu', isVerified: true, organizationId: orgKerala.id },
    { name: 'Sahyadri Herbals', slug: 'sahyadri-herbals', isVerified: false, organizationId: orgDhanvantari.id },
    { name: 'Nirmal Ayur', slug: 'nirmal-ayur', isVerified: false, organizationId: orgDhanvantari.id },
    { name: 'Vanaushadhi Labs', slug: 'vanaushadhi-labs', isVerified: true, organizationId: orgKerala.id },
    { name: 'Ganga Botanicals', slug: 'ganga-botanicals', isVerified: true, organizationId: orgKerala.id },
  ];

  const brandRecords: Record<string, any> = {};
  for (const b of brandsData) {
    const brand = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: { name: b.name, isVerified: b.isVerified, organizationId: b.organizationId },
      create: { name: b.name, slug: b.slug, isVerified: b.isVerified, organizationId: b.organizationId },
    });
    brandRecords[b.name] = brand;
  }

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
  // 5. SEED 24 AUTHENTIC AYURVEDIC FORMULATIONS (3 PER CATEGORY)
  // ==========================================================================
  console.log('🌿 Seeding 24 Authentic Classical & Proprietary Formulations across 8 Categories...');
  const productsSeedData = [
    // ------------------------------------------------------------------------
    // CATEGORY 1: Classical Asava & Arishta (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'draksharishta-classical-fermented-450ml',
      title: 'Draksharishta Classical Respiratory & Digestive Elixir',
      ayurvedicName: 'द्राक्षारिष्टम्',
      categoryId: 'classical-asava-arishta',
      classicalReference: 'Sharangadhara Samhita, Madhyama Khanda 10/68-72',
      latinBinomials: ['Vitis vinifera', 'Woodfordia fruticosa', 'Cinnamomum zeylanicum'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-DRK-450ML', packagingSize: '450 ml Bottle', retailMrp: 260.00, sellingPrice: 230.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 500 },
      ],
    },
    {
      slug: 'dashamularishta-vitality-tonic-450ml',
      title: 'Dashamularishta Classical Restorative Post-Partum & Vitality Tonic',
      ayurvedicName: 'दशमूलारिष्टम्',
      categoryId: 'classical-asava-arishta',
      classicalReference: 'Bhaishajya Ratnavali, Sharangadhara Samhita 10/77-92',
      latinBinomials: ['Aegle marmelos', 'Premna serratifolia', 'Oroxylum indicum', 'Stereospermum suaveolens'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-DSM-450ML', packagingSize: '450 ml Bottle', retailMrp: 310.00, sellingPrice: 275.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 400 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 2: Medicated Ghruta & Taila (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'ksheerabala-taila-101-avartana',
      title: 'Ksheerabala Taila 101 Avartana Neurological Drops',
      ayurvedicName: 'क्षीरबला तैलम् (१०१ आवर्तन)',
      categoryId: 'medicated-ghruta-taila',
      classicalReference: 'Sahasrayogam, Taila Prakarana 45',
      latinBinomials: ['Sida cordifolia', 'Sesamum indicum', 'Bos taurus (Milk)'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-KBT-25ML', packagingSize: '25 ml Dropper Bottle', retailMrp: 450.00, sellingPrice: 395.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 320 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 3: Vati & Gutika (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'chandraprabha-vati-urinary-care',
      title: 'Chandraprabha Vati Classical Kidney & Urinary Support',
      ayurvedicName: 'चन्द्रप्रभावटी',
      categoryId: 'vati-gutika',
      classicalReference: 'Sharangadhara Samhita, Madhyama Khanda 7/40-49',
      latinBinomials: ['Commiphora mukul', 'Asphaltum punjabianum', 'Cinnamomum camphora'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-CPV-60T', packagingSize: '60 Tablets (500mg)', retailMrp: 240.00, sellingPrice: 210.00, baseMoq: 15, bulk5xDiscountPct: 8.00, stock: 700 },
      ],
    },
    {
      slug: 'arogyavardhini-vati-liver-detox',
      title: 'Arogyavardhini Vati Classical Hepato-Protective Pills',
      ayurvedicName: 'आरोग्यवर्धिनी वटी',
      categoryId: 'vati-gutika',
      classicalReference: 'Rasa Ratna Samucchaya 20/87-93',
      latinBinomials: ['Picrorhiza kurroa', 'Terminalia chebula', 'Plumbago zeylanica'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-AGV-80T', packagingSize: '80 Tablets (250mg)', retailMrp: 290.00, sellingPrice: 255.00, baseMoq: 12, bulk5xDiscountPct: 8.00, stock: 620 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 4: Churna & Kwatha (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'avipattikar-churna-digestive-relief',
      title: 'Avipattikar Churna Hyperacidity & Pitta Balancing Powder',
      ayurvedicName: 'अविपत्तिकर चूर्णम्',
      categoryId: 'churna-kwatha',
      classicalReference: 'Bhaishajya Ratnavali, Amlapitta Rogadhikara 25-29',
      latinBinomials: ['Operculina turpethum', 'Zingiber officinale', 'Piper nigrum', 'Piper longum'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-AVC-100G', packagingSize: '100 g Stand-up Pouch', retailMrp: 140.00, sellingPrice: 120.00, baseMoq: 15, bulk5xDiscountPct: 8.00, stock: 850 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 5: Bhasma & Rasashastra (3 Formulations)
    // ------------------------------------------------------------------------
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
    {
      slug: 'shankha-bhasma-calcium-purified',
      title: 'Shankha Bhasma Purified Conch Shell Bio-Calcium Calx',
      ayurvedicName: 'शंख भस्म',
      categoryId: 'bhasma-rasashastra',
      classicalReference: 'Rasa Tarangini, Taranga 12/17-21',
      latinBinomials: ['Turbinella pyrum', 'Citrus limon'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-SKB-10G', packagingSize: '10 g Glass Jar', retailMrp: 120.00, sellingPrice: 105.00, baseMoq: 20, bulk5xDiscountPct: 8.00, stock: 400 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 6: Avaleha & Paka (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'vasavaleha-bronchial-support-jam',
      title: 'Vasavaleha Classical Adhatoda Bronchial Care Confection',
      ayurvedicName: 'वासावलेह',
      categoryId: 'avaleha-paka',
      classicalReference: 'Bhaishajya Ratnavali, Rajayakshma Rogadhikara',
      latinBinomials: ['Justicia adhatoda (Vasa)', 'Piper longum', 'Clerodendrum serratum'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 3,
      variants: [
        { sku: 'AS-VAS-250G', packagingSize: '250 g Glass Jar', retailMrp: 220.00, sellingPrice: 195.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 500 },
      ],
    },
    {
      slug: 'brahma-rasayana-cognitive-jam',
      title: 'Brahma Rasayana Premium Cognitive & Memory Rejuvenator',
      ayurvedicName: 'ब्रह्म रसायन',
      categoryId: 'avaleha-paka',
      classicalReference: 'Charaka Samhita, Chikitsa Sthana 1/1:57-74',
      latinBinomials: ['Phyllanthus emblica', 'Terminalia chebula', 'Boerhavia diffusa'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-BMR-500G', packagingSize: '500 g Glass Jar', retailMrp: 480.00, sellingPrice: 420.00, baseMoq: 8, bulk5xDiscountPct: 8.00, stock: 350 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 7: Standardized Herbal Extracts (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'curcumin-95-standardized-extract',
      title: 'Curcumin 95% Standardized Turmeric Extract (Ghan Satva)',
      ayurvedicName: 'हरिद्रा घन सत्व (९५% करक्यूमिन)',
      categoryId: 'standardized-extracts',
      classicalReference: 'Ayurvedic Pharmacopoeia of India (API)',
      latinBinomials: ['Curcuma longa'],
      formulationType: FormulationType.PATENT_PROPRIETARY,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-CUR-60C', packagingSize: '60 Veg Capsules (500mg)', retailMrp: 599.00, sellingPrice: 519.00, baseMoq: 10, bulk5xDiscountPct: 8.00, stock: 600 },
      ],
    },
    {
      slug: 'guduchi-giloy-ghan-vati-pure',
      title: 'Guduchi (Giloy) Ghan Vati Standardized Aqueous Extract',
      ayurvedicName: 'गुडूची घन वटी',
      categoryId: 'standardized-extracts',
      classicalReference: 'Ayurvedic Pharmacopoeia of India (API), Siddha Yoga Samgraha',
      latinBinomials: ['Tinospora cordifolia'],
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-GDV-60T', packagingSize: '60 Tablets (500mg)', retailMrp: 175.00, sellingPrice: 150.00, baseMoq: 20, bulk5xDiscountPct: 8.00, stock: 950 },
      ],
    },

    // ------------------------------------------------------------------------
    // CATEGORY 8: AYUSH Cosmetics & Topical Ointments (3 Formulations)
    // ------------------------------------------------------------------------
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
      slug: 'nalpamaradi-thailam-radiance',
      title: 'Nalpamaradi Thailam Ayurvedic Skin Brightening & De-tan Oil',
      ayurvedicName: 'नाल्पामरादि तैलम्',
      categoryId: 'ayush-cosmetics-topicals',
      classicalReference: 'Sahasrayogam, Taila Yoga Prakarana',
      latinBinomials: ['Ficus benghalensis', 'Ficus microcarpa', 'Ficus religiosa', 'Ficus racemosa', 'Curcuma longa'],
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-NPT-200ML', packagingSize: '200 ml Bottle', retailMrp: 580.00, sellingPrice: 499.00, baseMoq: 8, bulk5xDiscountPct: 8.00, stock: 420 },
      ],
    },
    {
      slug: 'shatadhauta-ghruta-salve',
      title: 'Shatadhauta Ghruta 100-Times Washed Ghee Skin Soothing Salve',
      ayurvedicName: 'शतधौत घृतम्',
      categoryId: 'ayush-cosmetics-topicals',
      classicalReference: 'Charaka Samhita, Chikitsa Sthana 21/80',
      latinBinomials: ['Desi Cow Ghee', 'Nelumbo nucifera'],
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      variants: [
        { sku: 'AS-SDG-50G', packagingSize: '50 g Glass Pot', retailMrp: 650.00, sellingPrice: 575.00, baseMoq: 6, bulk5xDiscountPct: 8.00, stock: 280 },
      ],
    },

    // ------------------------------------------------------------------------
    // PROTOTYPE SHOP FORMULATIONS (14 Authentic Products matching prototype P)
    // ------------------------------------------------------------------------
    {
      slug: 'ashwagandha-capsules',
      title: 'Ashwagandha Capsules',
      ayurvedicName: 'अश्वगंधा कैप्सूल',
      brandName: 'Himalaya Wellness',
      categoryId: 'herbal-supplements',
      dosageForm: 'Capsule',
      formulationType: FormulationType.PATENT_PROPRIETARY,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 9,
      rating: 4.5,
      reviewCount: 124,
      images: ['/images/products/p1.webp'],
      latinBinomials: ['Withania somnifera'],
      variants: [
        { sku: 'HW-ASH-60C', packagingSize: '60 capsules', retailMrp: 450.00, sellingPrice: 350.00, baseMoq: 50, bulk5xDiscountPct: 23.4, stock: 800 },
      ],
    },
    {
      slug: 'brahmi-oil',
      title: 'Brahmi Oil',
      ayurvedicName: 'ब्राह्मी तैलम्',
      brandName: 'Kerala Ayurveda',
      categoryId: 'ayurvedic-oils',
      dosageForm: 'Oil',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 7,
      rating: 4.4,
      reviewCount: 98,
      images: ['/images/products/p2.webp'],
      latinBinomials: ['Bacopa monnieri', 'Sesamum indicum'],
      variants: [
        { sku: 'KA-BRH-100ML', packagingSize: '100 ml', retailMrp: 299.00, sellingPrice: 250.00, baseMoq: 40, bulk5xDiscountPct: 23.2, stock: 650 },
      ],
    },
    {
      slug: 'neem-face-wash',
      title: 'Neem Face Wash',
      ayurvedicName: 'निम्बा मुख प्रक्षालन जेल',
      brandName: 'Biotique',
      categoryId: 'personal-care-cosmetics',
      dosageForm: 'Gel',
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 8,
      rating: 4.3,
      reviewCount: 210,
      images: ['/images/products/p3.webp'],
      latinBinomials: ['Azadirachta indica'],
      variants: [
        { sku: 'BT-NFW-150ML', packagingSize: '150 ml', retailMrp: 180.00, sellingPrice: 180.00, baseMoq: 60, bulk5xDiscountPct: 24.4, stock: 900 },
      ],
    },
    {
      slug: 'triphala-tablets',
      title: 'Triphala Tablets',
      ayurvedicName: 'त्रिफला वटी',
      brandName: 'Patanjali',
      categoryId: 'ayurvedic-medicines',
      dosageForm: 'Tablet',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 10,
      rating: 4.5,
      reviewCount: 310,
      images: ['/images/products/p4.webp'],
      latinBinomials: ['Terminalia chebula', 'Terminalia bellirica', 'Phyllanthus emblica'],
      variants: [
        { sku: 'PJ-TPH-60T', packagingSize: '60 tablets', retailMrp: 260.00, sellingPrice: 220.00, baseMoq: 50, bulk5xDiscountPct: 23.6, stock: 1200 },
      ],
    },
    {
      slug: 'ayurvedic-toothpaste',
      title: 'Ayurvedic Toothpaste',
      ayurvedicName: 'दंत कान्ति हर्बल पेस्ट',
      brandName: 'Dabur',
      categoryId: 'oral-care',
      dosageForm: 'Paste',
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 11,
      rating: 4.6,
      reviewCount: 450,
      images: ['/images/products/p5.webp'],
      latinBinomials: ['Syzygium aromaticum', 'Acacia arabica'],
      variants: [
        { sku: 'DB-ATP-150G', packagingSize: '150 g', retailMrp: 99.00, sellingPrice: 99.00, baseMoq: 100, bulk5xDiscountPct: 25.2, stock: 1500 },
      ],
    },
    {
      slug: 'pain-relief-balm',
      title: 'Pain Relief Balm',
      ayurvedicName: 'वेदना शामक बाम',
      brandName: 'Zandu',
      categoryId: 'pain-relief-products',
      dosageForm: 'Balm',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 6,
      rating: 4.4,
      reviewCount: 175,
      images: ['/images/products/p6.webp'],
      latinBinomials: ['Gaultheria fragrantissima', 'Mentha arvensis'],
      variants: [
        { sku: 'ZD-PRB-25ML', packagingSize: '25 ml', retailMrp: 190.00, sellingPrice: 160.00, baseMoq: 80, bulk5xDiscountPct: 24.3, stock: 950 },
      ],
    },
    {
      slug: 'kumkumadi-face-cream',
      title: 'Kumkumadi Face Cream',
      ayurvedicName: 'कुंकुमादि मुख लेप',
      brandName: 'Sahyadri Herbals',
      categoryId: 'personal-care-cosmetics',
      dosageForm: 'Cream',
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 2,
      popularity: 4,
      rating: 4.2,
      reviewCount: 64,
      images: ['/images/products/cat4.webp'],
      latinBinomials: ['Crocus sativus', 'Santalum album'],
      variants: [
        { sku: 'SH-KFC-50G', packagingSize: '50 g', retailMrp: 499.00, sellingPrice: 420.00, baseMoq: 30, bulk5xDiscountPct: 22.6, stock: 400 },
      ],
    },
    {
      slug: 'mahanarayan-oil',
      title: 'Mahanarayan Oil',
      ayurvedicName: 'महानारायण तैलम्',
      brandName: 'Nirmal Ayur',
      categoryId: 'ayurvedic-oils',
      dosageForm: 'Oil',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 2,
      popularity: 3,
      rating: 4.3,
      reviewCount: 52,
      images: ['/images/products/cat3.webp'],
      latinBinomials: ['Asparagus racemosus', 'Aegle marmelos', 'Tribulus terrestris'],
      variants: [
        { sku: 'NA-MNO-200ML', packagingSize: '200 ml', retailMrp: 285.00, sellingPrice: 285.00, baseMoq: 40, bulk5xDiscountPct: 22.4, stock: 380 },
      ],
    },
    {
      slug: 'shatavari-granules',
      title: 'Shatavari Granules',
      ayurvedicName: 'शतावरी ग्रेन्यूल्स',
      brandName: 'Vanaushadhi Labs',
      categoryId: 'womens-wellness',
      dosageForm: 'Granules',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 5,
      rating: 4.4,
      reviewCount: 88,
      images: ['/images/products/cat7.webp'],
      latinBinomials: ['Asparagus racemosus'],
      variants: [
        { sku: 'VL-STG-200G', packagingSize: '200 g', retailMrp: 390.00, sellingPrice: 340.00, baseMoq: 40, bulk5xDiscountPct: 22.9, stock: 520 },
      ],
    },
    {
      slug: 'moringa-leaf-powder',
      title: 'Moringa Leaf Powder',
      ayurvedicName: 'शिग्रु पत्र चूर्ण',
      brandName: 'Ganga Botanicals',
      categoryId: 'herbal-supplements',
      dosageForm: 'Powder',
      formulationType: FormulationType.FOOD_SUPPLEMENT,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 2,
      rating: 4.1,
      reviewCount: 41,
      images: ['/images/products/cat2.webp'],
      latinBinomials: ['Moringa oleifera'],
      variants: [
        { sku: 'GB-MLP-100G', packagingSize: '100 g', retailMrp: 199.00, sellingPrice: 199.00, baseMoq: 60, bulk5xDiscountPct: 25.6, stock: 610 },
      ],
    },
    {
      slug: 'dashmool-kwath',
      title: 'Dashmool Kwath',
      ayurvedicName: 'दशमूल क्वाथ चूर्ण',
      brandName: 'Vanaushadhi Labs',
      categoryId: 'ayurvedic-medicines',
      dosageForm: 'Powder',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 1,
      rating: 4.2,
      reviewCount: 37,
      images: ['/images/products/cat1.webp'],
      latinBinomials: ['Aegle marmelos', 'Gmelina arborea'],
      variants: [
        { sku: 'VL-DMK-250G', packagingSize: '250 g', retailMrp: 210.00, sellingPrice: 175.00, baseMoq: 50, bulk5xDiscountPct: 25.1, stock: 480 },
      ],
    },
    {
      slug: 'joint-care-oil',
      title: 'Joint Care Oil',
      ayurvedicName: 'संधि शूल हर तैल',
      brandName: 'Sahyadri Herbals',
      categoryId: 'pain-relief-products',
      dosageForm: 'Oil',
      formulationType: FormulationType.CLASSICAL,
      containsScheduleE1: false,
      verificationLevel: 2,
      popularity: 2,
      rating: 4.3,
      reviewCount: 59,
      images: ['/images/products/cat5.webp'],
      latinBinomials: ['Ricinus communis', 'Eucalyptus globulus'],
      variants: [
        { sku: 'SH-JCO-100ML', packagingSize: '100 ml', retailMrp: 360.00, sellingPrice: 310.00, baseMoq: 40, bulk5xDiscountPct: 23.2, stock: 370 },
      ],
    },
    {
      slug: 'herbal-tooth-powder',
      title: 'Herbal Tooth Powder',
      ayurvedicName: 'हर्बल दंत मंजन',
      brandName: 'Nirmal Ayur',
      categoryId: 'oral-care',
      dosageForm: 'Powder',
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 3,
      rating: 4.0,
      reviewCount: 73,
      images: ['/images/products/cat6.webp'],
      latinBinomials: ['Bambusa bambos', 'Piper nigrum'],
      variants: [
        { sku: 'NA-HTP-100G', packagingSize: '100 g', retailMrp: 85.00, sellingPrice: 85.00, baseMoq: 120, bulk5xDiscountPct: 27.0, stock: 850 },
      ],
    },
    {
      slug: 'tulsi-wellness-kit',
      title: 'Tulsi Wellness Kit',
      ayurvedicName: 'तुलसी आरोग्य किट',
      brandName: 'Ganga Botanicals',
      categoryId: 'health-wellness',
      dosageForm: 'Kit',
      formulationType: FormulationType.FOOD_SUPPLEMENT,
      containsScheduleE1: false,
      verificationLevel: 4,
      popularity: 4,
      rating: 4.5,
      reviewCount: 29,
      images: ['/images/products/cat8.webp'],
      latinBinomials: ['Ocimum sanctum', 'Ocimum gratissimum'],
      variants: [
        { sku: 'GB-TWK-3PC', packagingSize: '3 items', retailMrp: 650.00, sellingPrice: 549.00, baseMoq: 20, bulk5xDiscountPct: 23.5, stock: 320 },
      ],
    },
    // Admin Demo: Under Review
    {
      slug: 'brahmi-memory-nectar-under-review',
      title: 'Brahmi Memory Nectar Syrup',
      ayurvedicName: 'ब्राह्मी मेध्य सिरप',
      brandName: 'Sahyadri Herbals',
      categoryId: 'herbal-supplements',
      dosageForm: 'Liquid',
      formulationType: FormulationType.PATENT_PROPRIETARY,
      containsScheduleE1: false,
      verificationLevel: 2,
      popularity: 0,
      rating: 0,
      reviewCount: 0,
      images: ['/images/products/p2.webp'],
      status: ProductStatus.UNDER_REVIEW,
      latinBinomials: ['Bacopa monnieri', 'Convolvulus pluricaulis'],
      variants: [
        { sku: 'SH-BMN-200ML', packagingSize: '200 ml', retailMrp: 350.00, sellingPrice: 299.00, baseMoq: 30, bulk5xDiscountPct: 20.0, stock: 150 },
      ],
    },
    // Admin Demo: Rejected
    {
      slug: 'herbal-eczema-cure-rejected',
      title: 'Herbal Eczema Cure Relief Ointment',
      ayurvedicName: 'कुष्ठ हर लेप',
      brandName: 'Nirmal Ayur',
      categoryId: 'ayush-cosmetics-topicals',
      dosageForm: 'Cream',
      formulationType: FormulationType.COSMETIC,
      containsScheduleE1: false,
      verificationLevel: 1,
      popularity: 0,
      rating: 0,
      reviewCount: 0,
      images: ['/images/products/cat4.webp'],
      status: ProductStatus.REJECTED,
      rejectionReason: 'Violates Rule 106 and DMR Act: contains unverified permanent cure claims for eczema.',
      latinBinomials: ['Curcuma longa', 'Azadirachta indica'],
      variants: [
        { sku: 'NA-HEC-50G', packagingSize: '50 g', retailMrp: 600.00, sellingPrice: 499.00, baseMoq: 20, bulk5xDiscountPct: 20.0, stock: 100 },
      ],
    },
  ];

  for (const p of productsSeedData as any[]) {
    const dosageForm = p.dosageForm
      ? p.dosageForm
      : p.title.includes('Tablets') || p.title.includes('Pills') ? 'Vati (Tablets)' 
      : p.title.includes('Powder') ? 'Churna (Powder)' 
      : p.title.includes('Oil') ? 'Taila (Medicated Oil)' 
      : p.title.includes('Ghee') ? 'Ghruta (Medicated Ghee)'
      : p.title.includes('Jam') ? 'Avaleha (Confection)'
      : p.title.includes('Extract') ? 'Ghan Satva (Extract)'
      : 'Asava / Arishta (Liquid)';

    const brandId = p.brandName ? brandRecords[p.brandName]?.id : undefined;
    const organizationId = p.brandName ? (brandRecords[p.brandName]?.organizationId || orgKerala.id) : orgKerala.id;
    const productStatus = p.status || ProductStatus.PUBLISHED;
    const popularity = p.popularity || 0;
    const averageRating = p.rating || 0.00;
    const totalReviews = p.reviewCount || 0;
    const images = p.images || [`/images/products/${p.slug}.webp`];

    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        brandId,
        ayurvedicName: p.ayurvedicName,
        shortDescription: `${p.title} - Classical formulation referenced in ${p.classicalReference || 'API'}.`,
        fullDescription: `Authentic Ayurvedic formulation prepared strictly in accordance with statutory guidelines and Schedule T Good Manufacturing Practices. Latin Actives: ${p.latinBinomials.join(', ')}.`,
        categoryId: p.categoryId,
        classicalReference: p.classicalReference,
        latinBinomials: p.latinBinomials,
        formulationType: p.formulationType,
        dosageForm,
        indications: ['Digestive balance', 'Vata-Pitta equilibrium', 'Tissue rejuvenation'],
        contraindications: p.containsScheduleE1 ? ['To be consumed strictly under prescription of registered Ayurvedic Medical Practitioner'] : [],
        ayushLicenseNo: 'AYU-KL-MFG-2021-049',
        images,
        containsScheduleE1: p.containsScheduleE1,
        scheduleE1Notes: p.scheduleE1Notes,
        verificationLevel: p.verificationLevel,
        status: productStatus,
        popularity,
        averageRating,
        totalReviews,
        rejectionReason: p.rejectionReason || null,
      },
      create: {
        organizationId,
        brandId,
        slug: p.slug,
        title: p.title,
        ayurvedicName: p.ayurvedicName,
        shortDescription: `${p.title} - Classical formulation referenced in ${p.classicalReference || 'API'}.`,
        fullDescription: `Authentic Ayurvedic formulation prepared strictly in accordance with statutory guidelines and Schedule T Good Manufacturing Practices. Latin Actives: ${p.latinBinomials.join(', ')}.`,
        categoryId: p.categoryId,
        classicalReference: p.classicalReference,
        latinBinomials: p.latinBinomials,
        formulationType: p.formulationType,
        dosageForm,
        indications: ['Digestive balance', 'Vata-Pitta equilibrium', 'Tissue rejuvenation'],
        contraindications: p.containsScheduleE1 ? ['To be consumed strictly under prescription of registered Ayurvedic Medical Practitioner'] : [],
        ayushLicenseNo: 'AYU-KL-MFG-2021-049',
        images,
        containsScheduleE1: p.containsScheduleE1,
        scheduleE1Notes: p.scheduleE1Notes,
        verificationLevel: p.verificationLevel,
        status: productStatus,
        popularity,
        averageRating,
        totalReviews,
        rejectionReason: p.rejectionReason || null,
      },
    });

    for (const v of p.variants) {
      const barcode = generateEan13(v.sku);
      const variant = await prisma.productVariant.upsert({
        where: { sku: v.sku },
        update: {
          packagingSize: v.packagingSize,
          barcode,
          retailMrp: v.retailMrp,
          sellingPrice: v.sellingPrice,
          baseMoq: v.baseMoq,
          bulk5xDiscountPct: v.bulk5xDiscountPct,
          stockQuantity: v.stock,
        },
        create: {
          productId: product.id,
          sku: v.sku,
          barcode,
          packagingSize: v.packagingSize,
          retailMrp: v.retailMrp,
          sellingPrice: v.sellingPrice,
          baseMoq: v.baseMoq,
          bulk5xDiscountPct: v.bulk5xDiscountPct,
          stockQuantity: v.stock,
        },
      });

      // Seed sample NABL Batch COA for high-level variants
      const batchNo = `BATCH-2026-${v.sku.slice(3, 8)}`;
      await prisma.batchCOA.upsert({
        where: { id: `00000000-0000-0000-0000-${v.sku.slice(0, 12).replace(/[^a-f0-9]/gi, '0').padEnd(12, '0')}` },
        update: {},
        create: {
          id: `00000000-0000-0000-0000-${v.sku.slice(0, 12).replace(/[^a-f0-9]/gi, '0').padEnd(12, '0')}`,
          variantId: variant.id,
          batchNumber: batchNo,
          manufacturingDate: new Date('2026-01-15'),
          expiryDate: new Date('2029-01-14'),
          nablLabName: 'National AYUSH Analytical Testing Lab, New Delhi',
          nablReportNo: `NABL-AYU-2026-${v.sku.slice(3, 7)}`,
          heavyMetalsPass: true,
          microbiologicalPass: true,
          pesticideResiduesPass: true,
          assayParameters: {
            leadPpm: 2.1,
            arsenicPpm: 0.8,
            mercuryPpm: 0.1,
            cadmiumPpm: 0.2,
            totalBacterialCountCfuG: 120,
            yeastAndMouldCfuG: 15,
          },
        },
      });

      // Seed warehouse InventoryItem
      await prisma.inventoryItem.upsert({
        where: {
          warehouseId_variantId_batchNumber: {
            warehouseId: warehouseKerala.id,
            variantId: variant.id,
            batchNumber: batchNo,
          },
        },
        update: {
          quantityOnHand: v.stock,
        },
        create: {
          warehouseId: warehouseKerala.id,
          variantId: variant.id,
          batchNumber: batchNo,
          quantityOnHand: v.stock,
          quantityReserved: 0,
          reorderThreshold: Math.max(10, Math.floor(v.stock * 0.1)),
          reorderQuantity: Math.max(50, Math.floor(v.stock * 0.4)),
          aisleLocation: `Aisle-${v.sku.slice(3, 5)}-Bay1`,
        },
      });
    }
  }

  console.log('📚 Seeding Knowledge Hub guides & checklists...');
  const knowledgeCount = await seedKnowledge(prisma);
  console.log(`   ${knowledgeCount} knowledge articles ensured.`);

  console.log('✅ AyurSetu Enterprise Database Seeding Completed Successfully with 24 Formulations & Warehouses!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding Failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
