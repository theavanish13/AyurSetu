// AyurSetu OpenAPI Specification Exporter Script (AYU-BE-011-05)
// Standard: Generates static OpenAPI 3.0 JSON specification for frontend SDK code generation,
// contract testing, and external API documentation portals.

import { NestFactory } from '@nestjs/core';
import * as fs from 'fs';
import * as path from 'path';
import { AppModule } from '../app.module';
import { createSwaggerDocument } from '../swagger';

export async function exportOpenApiSpec(): Promise<void> {
  console.log('🌿 [AyurSetu] Bootstrapping application context for OpenAPI spec generation...');

  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  try {
    const document = createSwaggerDocument(app);

    // 1. Primary export inside apps/api/openapi.json
    const apiOutputPath = path.resolve(__dirname, '../../openapi.json');
    fs.writeFileSync(apiOutputPath, JSON.stringify(document, null, 2), 'utf-8');
    console.log(`✅ [AyurSetu] OpenAPI 3.0 spec successfully written to: ${apiOutputPath}`);

    // 2. Types package mirror for frontend SDK generation
    const typesOutputPath = path.resolve(__dirname, '../../../../packages/types/src/openapi.json');
    if (fs.existsSync(path.dirname(typesOutputPath))) {
      fs.writeFileSync(typesOutputPath, JSON.stringify(document, null, 2), 'utf-8');
      console.log(`✅ [AyurSetu] OpenAPI 3.0 spec mirrored to @ayursetu/types: ${typesOutputPath}`);
    }

    // 3. Documentation mirror in docs/api/openapi.json
    const docsDir = path.resolve(__dirname, '../../../../docs/api');
    if (!fs.existsSync(docsDir)) {
      fs.mkdirSync(docsDir, { recursive: true });
    }
    const docsOutputPath = path.join(docsDir, 'openapi.json');
    fs.writeFileSync(docsOutputPath, JSON.stringify(document, null, 2), 'utf-8');
    console.log(`✅ [AyurSetu] OpenAPI 3.0 spec mirrored to docs vault: ${docsOutputPath}`);
  } finally {
    await app.close();
  }
}

// Allow direct CLI execution: ts-node src/scripts/export-openapi.ts
if (require.main === module) {
  exportOpenApiSpec()
    .then(() => {
      console.log('🎉 [AyurSetu] OpenAPI specification export complete.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ [AyurSetu] Failed to export OpenAPI specification:', err);
      process.exit(1);
    });
}
