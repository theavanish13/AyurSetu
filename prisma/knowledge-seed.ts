// AyurSetu - Knowledge Hub seed content
// Prototype reference: ayursetu-source/genrated-html/AyurSetu-Website (2).html (ARTS + checklist cards)
// Idempotent: upserts by slug and never overwrites articles an admin has edited (update is a no-op).

import { KnowledgeArticleStatus, KnowledgeCategory, KnowledgeContentType, PrismaClient } from '@prisma/client';

interface SeedArticle {
  slug: string;
  title: string;
  summary: string;
  body: string;
  category: KnowledgeCategory;
  contentType?: KnowledgeContentType;
  coverImage: string;
  readMinutes: number;
  isFeatured?: boolean;
  tags: string[];
  relatedServiceSlug?: string;
  checklistGroups?: Array<{ group: string; items: string[] }>;
  daysAgo: number;
}

export const KNOWLEDGE_SEED: SeedArticle[] = [
  {
    slug: 'drug-supplement-or-cosmetic-how-herbal-products-are-classified',
    title: 'Drug, supplement or cosmetic? How herbal products are classified',
    summary: 'Why the same herb can fall under three different frameworks, and what decides it.',
    category: KnowledgeCategory.CLASSIFICATION,
    coverImage: '/images/products/svc_reg.webp',
    readMinutes: 7,
    isFeatured: true,
    tags: ['classification', 'ayurvedic drug', 'fssai', 'cosmetic'],
    relatedServiceSlug: 'product-classification',
    daysAgo: 6,
    body: `A herbal product is not classified by its ingredients alone. Ashwagandha can be an Ayurvedic medicine, a health supplement or an ingredient in a cosmetic, depending on how the product is made, described and sold.

## Why it matters

The pathway your product follows decides which licence applies, what the label must say and which claims are allowed. Getting it wrong early usually means reprinting packaging or restarting an application.

## What decides the outcome

- **The formulation.** A product made to a classical reference with prescribed processing is treated differently from a general herbal blend.
- **Intended use.** What the label, website and sales team say the product is for matters as much as what is inside.
- **The claims.** Anything that sounds like treating, curing or preventing a disease pushes a product towards the drug framework.
- **The format and dose.** Tablets, capsules and decoctions with a stated therapeutic dose are read differently from topical creams or food-style powders.

## The three common pathways

1. **Ayurvedic drug.** Manufactured under a state drug licence for Ayurvedic products and labelled to the applicable drug rules.
2. **Health supplement.** Regulated under the food safety framework and labelled as food, with different permitted claims.
3. **Cosmetic.** Applied externally for cleansing, beautifying or altering appearance, with its own labelling rules.

> The same herb can legitimately sit in more than one pathway. The product, not the herb, is what gets classified.

## What to do next

Write down your full ingredient list, your draft label and every claim you plan to make. Then ask a regulatory specialist to confirm the category before you spend on licensing or printing.`,
  },
  {
    slug: 'document-checklist-for-a-first-time-manufacturing-licence',
    title: 'Document checklist for a first-time manufacturing licence',
    summary: 'The records consultants ask for first, grouped by business, facility and product.',
    category: KnowledgeCategory.LICENSING,
    contentType: KnowledgeContentType.CHECKLIST,
    coverImage: '/images/products/cat1.webp',
    readMinutes: 6,
    tags: ['manufacturing licence', 'documents', 'checklist'],
    relatedServiceSlug: 'manufacturing-licence',
    daysAgo: 12,
    body: `Most delays in a first-time manufacturing licence come from missing or inconsistent paperwork, not from the authority. Use this list to gather everything before you start.

Names, addresses and dates must match across every document. A small mismatch between your PAN, lease and site plan is one of the most common reasons for a query.

> Requirements vary by state and product type. Treat this as a preparation list and confirm the final set with your consultant.`,
    checklistGroups: [
      {
        group: 'Business',
        items: [
          'Proof of constitution (partnership deed, incorporation certificate or proprietorship declaration)',
          'PAN of the firm or company',
          'GST registration certificate',
          'Identity and address proof of proprietor, partners or directors',
          'Board resolution or authorisation letter for the signatory',
          'Passport-size photographs of the signatory',
          'Udyam / MSME registration, if applicable',
          'Bank account details or cancelled cheque',
        ],
      },
      {
        group: 'Facility',
        items: [
          'Ownership deed or registered lease / rent agreement for the premises',
          'Site plan and layout drawing with dimensions',
          'Recent utility bill as address proof',
          'Local body or panchayat trade licence / NOC',
          'Pollution control board consent, where applicable',
          'Fire safety clearance, where applicable',
          'Water source details and a recent water test report',
          'List of plant and machinery with capacities',
        ],
      },
      {
        group: 'People and products',
        items: [
          'Qualification certificates of the technical staff',
          'Experience letters of the technical staff',
          'Appointment letters or consent of technical staff',
          'Product list with dosage form and classical reference',
          'Master formula and manufacturing process for each product',
          'Specimen label for each product',
          'Quality control arrangement (in-house lab or approved testing tie-up)',
          'Declaration of compliance with the applicable good manufacturing practice requirements',
        ],
      },
    ],
  },
  {
    slug: 'label-claims-what-you-can-and-cannot-say',
    title: 'Label claims: what you can and cannot say',
    summary: 'How to word benefits without straying into disease-treatment claims.',
    category: KnowledgeCategory.LABELLING,
    coverImage: '/images/products/p5.webp',
    readMinutes: 5,
    tags: ['label', 'claims', 'marketing'],
    relatedServiceSlug: 'label-claims-review',
    daysAgo: 20,
    body: `Claims are where most labels get into trouble. The rule of thumb is simple: describe support for normal function, not treatment of a named disease.

## Language that usually works

- "Traditionally used to support digestion"
- "Supports healthy joints and mobility"
- "Helps maintain normal energy levels"

## Language that usually does not

- Naming a disease or condition the product treats, cures or prevents
- Before-and-after promises or guaranteed results
- Suggesting government approval or endorsement you do not hold

## Check every surface

The label is only one place. Your product page, social posts, packaging inserts and sales scripts are all read as claims. A compliant label does not protect a non-compliant website.

> Ayurvedic drugs follow their own labelling and claim rules. Do not copy wording from a supplement or cosmetic label.

## Before you print

Share the artwork with a regulatory reviewer. Fixing a claim in a file costs nothing; fixing it after a print run costs the run.`,
  },
  {
    slug: 'preparing-for-online-licence-applications',
    title: 'Preparing for online licence applications',
    summary: 'Getting your documents digital, named and versioned before you start.',
    category: KnowledgeCategory.LICENSING,
    coverImage: '/images/products/hero.webp',
    readMinutes: 6,
    tags: ['portal', 'documents', 'application'],
    relatedServiceSlug: 'manufacturing-licence',
    daysAgo: 28,
    body: `Online portals reward preparation. Most failed uploads and avoidable queries trace back to files that were scanned badly, named inconsistently or out of date.

## Scan and size

- Scan in colour at a readable resolution and keep each file within the portal's size limit.
- One document per file. Do not combine unrelated papers into one PDF.
- Check every page is upright, complete and legible before you upload.

## Name and version

Use a predictable pattern such as \`premises-lease-agreement_v2.pdf\`. When a document is replaced, keep the previous version so you can show what was submitted and when.

## Keep a submission record

For every application, record the date, the reference number issued and any acknowledgement. On AyurSetu this is kept on your case dashboard automatically.

> Authorities may raise queries after submission. Answering within the stated period keeps the application moving.

## Before you click submit

Read every field once more against your source documents. Names, addresses and dates must match exactly.`,
  },
  {
    slug: 'when-a-herbal-product-is-a-health-supplement',
    title: 'When a herbal product is a health supplement',
    summary: 'A plain-language overview of the separate FSSAI framework.',
    category: KnowledgeCategory.SUPPLEMENTS,
    coverImage: '/images/products/cat2.webp',
    readMinutes: 5,
    tags: ['fssai', 'supplement', 'nutraceutical'],
    relatedServiceSlug: 'product-classification',
    daysAgo: 35,
    body: `Some herbal products are regulated as food rather than as medicine. These are health supplements, governed by the food safety framework and overseen by FSSAI.

## How it differs from an Ayurvedic drug

- It is licensed and registered as a food business, not under a drug licence.
- Permitted ingredients, quantities and claims follow the food regulations.
- The label carries food-style declarations and cannot present the product as a medicine.

## Signs your product may be a supplement

- It is positioned for general wellness and nutrition, not a disease.
- Ingredients and doses fall within the permitted lists for supplements.
- It is sold in a food-like format and marketed as a daily-use product.

> A product cannot be both. Choosing a pathway early keeps your licence, label and marketing consistent.

## Next step

If you are unsure, get the classification confirmed in writing before you apply for a licence. The wrong choice affects every step that follows.`,
  },
  {
    slug: 'first-steps-to-exporting-ayurvedic-products',
    title: 'First steps to exporting Ayurvedic products',
    summary: 'Questions to answer before you talk to an overseas buyer.',
    category: KnowledgeCategory.EXPORT,
    coverImage: '/images/products/svc_mkt.webp',
    readMinutes: 6,
    tags: ['export', 'international', 'buyers'],
    relatedServiceSlug: 'export-documentation',
    daysAgo: 44,
    body: `Exporting starts long before the first shipment. Each destination country decides how it treats your product, and that classification may differ from India's.

## Questions to answer first

1. **How will the destination country classify the product?** Medicine, food supplement, cosmetic and traditional product are often treated differently.
2. **Are your ingredients permitted there?** Some herbs are restricted or banned in certain markets.
3. **What documents will the buyer ask for?** Typical requests include your licence, certificates of analysis and a free sale or GMP certificate.
4. **Who is the importer of record?** Many markets require a local entity to register the product.

## Prepare your own house

- Keep your manufacturing licence and product permissions current.
- Maintain batch records and certificates of analysis for every lot.
- Align labels with the destination's language and declaration rules.

> Do not agree delivery dates until you know the registration timeline in the destination country.

## Next step

Shortlist one or two target markets and research the rules for your product type before you invest in samples or travel.`,
  },
  {
    slug: 'label-review-checklist',
    title: 'Label review checklist',
    summary: 'Sixteen checks on declarations, ingredients and claims before you send artwork to print.',
    category: KnowledgeCategory.LABELLING,
    contentType: KnowledgeContentType.CHECKLIST,
    coverImage: '/images/products/p3.webp',
    readMinutes: 4,
    tags: ['label', 'checklist', 'artwork'],
    relatedServiceSlug: 'label-claims-review',
    daysAgo: 52,
    body: `Run through this list on the final artwork, not the draft. Tick each item against the printed-size proof.

> The required declarations differ between Ayurvedic drugs, supplements and cosmetics. Use the list that matches your product's pathway.`,
    checklistGroups: [
      {
        group: 'Mandatory declarations',
        items: [
          'Product name matches the licence or permission',
          'Licence number is printed correctly',
          'Batch number space is present',
          'Manufacturing and expiry date space is present',
          'Net quantity is stated in the correct units',
          'Manufacturer name and full address are shown',
        ],
      },
      {
        group: 'Ingredients and use',
        items: [
          'Full ingredient list in the required order',
          'Dosage and mode of use are stated',
          'Storage instructions are shown',
          'Warnings and contraindications are included',
          'Classical reference is cited, where the product is a classical formulation',
        ],
      },
      {
        group: 'Claims',
        items: [
          'No disease treatment claims on non-drug products',
          'Every claim can be supported with a reference or evidence',
          'No before-and-after or guaranteed-result wording',
          'No implied government approval or endorsement',
          'Required language and font size rules are met',
        ],
      },
    ],
  },
  {
    slug: 'seller-onboarding-checklist',
    title: 'Seller onboarding checklist',
    summary: 'Twelve items to have ready before you apply to sell on the AyurSetu marketplace.',
    category: KnowledgeCategory.MARKETPLACE,
    contentType: KnowledgeContentType.CHECKLIST,
    coverImage: '/images/products/p1.webp',
    readMinutes: 3,
    tags: ['seller', 'marketplace', 'onboarding'],
    relatedServiceSlug: undefined,
    daysAgo: 60,
    body: `Every listing on AyurSetu is reviewed for category, label and claims before it goes live. Having these items ready makes your application much faster.

> "Approved for listing" refers to AyurSetu's internal review only. It is not a statutory approval.`,
    checklistGroups: [
      {
        group: 'Business identity',
        items: [
          'Business registration proof',
          'PAN of the business',
          'GST registration certificate',
          'Bank account proof for settlements',
        ],
      },
      {
        group: 'Compliance',
        items: [
          'Valid manufacturing licence or authorisation to sell',
          'Product-wise licence or permission',
          'Latest certificate of analysis for current batches',
          'Brand authorisation or trademark proof',
        ],
      },
      {
        group: 'Listing content',
        items: [
          'Clear product images on a plain background',
          'Final label artwork for every product',
          'Product descriptions and claims, reviewed against the label',
          'Pricing, minimum order quantity and stock levels',
        ],
      },
    ],
  },
];

export async function seedKnowledge(prisma: PrismaClient): Promise<number> {
  for (const a of KNOWLEDGE_SEED) {
    const publishedAt = new Date(Date.now() - a.daysAgo * 24 * 60 * 60 * 1000);
    await prisma.knowledgeArticle.upsert({
      where: { slug: a.slug },
      // Never clobber edits made through the admin console.
      update: {},
      create: {
        slug: a.slug,
        title: a.title,
        summary: a.summary,
        body: a.body,
        checklistGroups: a.checklistGroups ?? undefined,
        category: a.category,
        contentType: a.contentType ?? KnowledgeContentType.GUIDE,
        status: KnowledgeArticleStatus.PUBLISHED,
        coverImage: a.coverImage,
        readMinutes: a.readMinutes,
        isFeatured: a.isFeatured ?? false,
        tags: a.tags,
        relatedServiceSlug: a.relatedServiceSlug ?? null,
        publishedAt,
      },
    });
  }
  return KNOWLEDGE_SEED.length;
}
