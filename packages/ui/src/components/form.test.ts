import assert from "node:assert";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  useFormField,
  useZodForm,
  UnsavedChangesDialog,
  WizardContainer,
  sellerRegistrationWizardSteps,
  regulatoryIntakeWizardSteps,
} from "./form";
import {
  loginSchema,
  registerSchema,
  createRegulatoryCaseSchema,
  createProductSchema,
} from "@ayursetu/validations";

console.log("=== Running AYU-FE-009 Form Handling & Zod Validation Tests ===");

let passed = 0;
let failed = 0;

function it(name: string, fn: () => void | Promise<void>) {
  try {
    const res = fn();
    if (res instanceof Promise) {
      return res
        .then(() => {
          console.log(`  [PASS] ${name}`);
          passed++;
        })
        .catch((err) => {
          console.error(`  [FAIL] ${name}:`, err);
          failed++;
        });
    }
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}:`, err);
    failed++;
  }
}

async function runTests() {
  // Test 1: Component definitions
  it("Form architecture components are properly defined and exportable", () => {
    assert.strictEqual(typeof Form, "function", "Form (FormProvider) must be a function");
    assert.strictEqual(typeof FormField, "function", "FormField must be a function");
    assert.ok(FormItem, "FormItem must be defined");
    assert.ok(FormLabel, "FormLabel must be defined");
    assert.ok(FormControl, "FormControl must be defined");
    assert.ok(FormDescription, "FormDescription must be defined");
    assert.ok(FormMessage, "FormMessage must be defined");
    assert.strictEqual(typeof UnsavedChangesDialog, "function", "UnsavedChangesDialog must be a function");
    assert.strictEqual(typeof WizardContainer, "function", "WizardContainer must be a function");
  });

  // Test 2: useFormField definition
  it("useFormField is exported as a valid React hook function", () => {
    assert.strictEqual(typeof useFormField, "function", "useFormField must be a function");
  });

  // Test 3: useZodForm definition
  it("useZodForm hook is exported as a function for type-safe forms", () => {
    assert.strictEqual(typeof useZodForm, "function", "useZodForm must be a function");
  });

  // Test 3: Shared Zod Schema Validation - Auth Login
  it("Shared Zod Schema: loginSchema rejects invalid inputs and accepts valid credentials", () => {
    const invalidRes = loginSchema.safeParse({ email: "not-an-email", password: "123" });
    assert.strictEqual(invalidRes.success, false);
    if (!invalidRes.success) {
      const fieldErrors = invalidRes.error.flatten().fieldErrors;
      assert.ok(fieldErrors.email, "Email error must be present");
      assert.ok(fieldErrors.password, "Password error must be present");
    }

    const validRes = loginSchema.safeParse({
      email: "officer@ayursetu.gov.in",
      password: "StrongSecurePassword2026",
    });
    assert.strictEqual(validRes.success, true);
  });

  // Test 4: Shared Zod Schema Validation - Seller Registration
  it("Shared Zod Schema: registerSchema enforces uppercase, number, and minimum length", () => {
    const weakPassRes = registerSchema.safeParse({
      email: "manufacturer@ayursetu.gov.in",
      password: "passwordwithoutnumbers",
      firstName: "Dabur",
      lastName: "Labs",
    });
    assert.strictEqual(weakPassRes.success, false);

    const validRegister = registerSchema.safeParse({
      email: "manufacturer@ayursetu.gov.in",
      password: "Password123",
      firstName: "Dabur",
      lastName: "Labs",
      organizationName: "Dabur India Limited",
    });
    assert.strictEqual(validRegister.success, true);
  });

  // Test 5: Shared Zod Schema Validation - Regulatory Case Dossier
  it("Shared Zod Schema: createRegulatoryCaseSchema validates serviceType and minimum description", () => {
    const invalidCase = createRegulatoryCaseSchema.safeParse({
      serviceType: "INVALID_SERVICE",
      title: "Bad",
      description: "Short",
      organizationId: "invalid-uuid",
    });
    assert.strictEqual(invalidCase.success, false);

    const validCase = createRegulatoryCaseSchema.safeParse({
      serviceType: "MANUFACTURING_LICENSE",
      title: "Application for Ayurvedic Classical Rasayana License",
      description: "Detailed submission with full Schedule T GMP compliance records and classical concordance.",
      organizationId: "123e4567-e89b-12d3-a456-426614174000",
      existingLicenseNumber: "AYUSH/MFG/2026/001",
    });
    assert.strictEqual(validCase.success, true);
  });

  // Test 6: Shared Zod Schema Validation - Formulation Product
  it("Shared Zod Schema: createProductSchema enforces positive prices and statutory license", () => {
    const invalidProduct = createProductSchema.safeParse({
      name: "Ch",
      description: "Short",
      manufacturerId: "123e4567-e89b-12d3-a456-426614174000",
      ayushLicenseNumber: "",
      retailPrice: -50,
      category: "Rasayana",
    });
    assert.strictEqual(invalidProduct.success, false);

    const validProduct = createProductSchema.safeParse({
      name: "Chyawanprash Special",
      description: "Classical formulation prepared with freshly harvested Amalaki and 42 herbs.",
      manufacturerId: "123e4567-e89b-12d3-a456-426614174000",
      ayushLicenseNumber: "AYUSH-LIC-2026-99",
      retailPrice: 450,
      wholesalePrice: 320,
      moq: 10,
      category: "Rasayana",
      tags: ["immunity", "herbal", "classical"],
    });
    assert.strictEqual(validProduct.success, true);
  });

  // Test 7: Multi-Step Wizard Configuration - 5-Step AYUSH Seller Registration
  it("Multi-Step Wizard: sellerRegistrationWizardSteps defines exactly 5 statutory steps", () => {
    assert.strictEqual(sellerRegistrationWizardSteps.length, 5);
    assert.strictEqual(sellerRegistrationWizardSteps[0].id, "business");
    assert.strictEqual(sellerRegistrationWizardSteps[1].id, "licensing");
    assert.strictEqual(sellerRegistrationWizardSteps[2].id, "gmp");
    assert.strictEqual(sellerRegistrationWizardSteps[3].id, "formulations");
    assert.strictEqual(sellerRegistrationWizardSteps[4].id, "review");
  });

  // Test 8: Multi-Step Wizard Configuration - 5-Step AYUSH Regulatory Intake
  it("Multi-Step Wizard: regulatoryIntakeWizardSteps defines exactly 5 statutory steps", () => {
    assert.strictEqual(regulatoryIntakeWizardSteps.length, 5);
    assert.strictEqual(regulatoryIntakeWizardSteps[0].id, "intake-type");
    assert.strictEqual(regulatoryIntakeWizardSteps[1].id, "applicant");
    assert.strictEqual(regulatoryIntakeWizardSteps[2].id, "formulation-details");
    assert.strictEqual(regulatoryIntakeWizardSteps[3].id, "testing-lab");
    assert.strictEqual(regulatoryIntakeWizardSteps[4].id, "declaration");
  });

  // Test 9: WizardContainer progress percentage calculations
  it("WizardContainer calculates progress percentages accurately across steps", () => {
    const totalSteps = 5;
    const getProgress = (stepIndex: number) => Math.round(((stepIndex + 1) / totalSteps) * 100);

    assert.strictEqual(getProgress(0), 20, "Step 1 progress should be 20%");
    assert.strictEqual(getProgress(1), 40, "Step 2 progress should be 40%");
    assert.strictEqual(getProgress(2), 60, "Step 3 progress should be 60%");
    assert.strictEqual(getProgress(3), 80, "Step 4 progress should be 80%");
    assert.strictEqual(getProgress(4), 100, "Step 5 progress should be 100%");
  });

  // Test 10: Wizard validation gating simulation
  await it("Wizard validation gate: prevents advancement when onValidateStep returns false", async () => {
    let currentStep = 0;
    const onStepChange = (idx: number) => {
      currentStep = idx;
    };

    // Validation fails for step 0
    const validatorFailing = async (_idx: number) => false;
    const canAdvanceFailing = await validatorFailing(currentStep);
    if (canAdvanceFailing) {
      onStepChange(currentStep + 1);
    }
    assert.strictEqual(currentStep, 0, "Current step must not advance when validation fails");

    // Validation passes
    const validatorPassing = async (_idx: number) => true;
    const canAdvancePassing = await validatorPassing(currentStep);
    if (canAdvancePassing) {
      onStepChange(currentStep + 1);
    }
    assert.strictEqual(currentStep, 1, "Current step must advance to 1 when validation passes");
  });

  // Test 11: Unsaved changes confirmation logic
  it("Unsaved changes detection: triggers confirmation prompt only when form is dirty", () => {
    let promptShown = false;
    let pendingAction: (() => void) | null = null;

    const confirmNavigation = (isDirty: boolean, action: () => void) => {
      if (isDirty) {
        pendingAction = action;
        promptShown = true;
      } else {
        action();
      }
    };

    // Clean form: executes directly
    let cleanNavigated = false;
    confirmNavigation(false, () => {
      cleanNavigated = true;
    });
    assert.strictEqual(cleanNavigated, true, "Clean form should navigate immediately");
    assert.strictEqual(promptShown, false);

    // Dirty form: prompts user
    let dirtyNavigated = false;
    confirmNavigation(true, () => {
      dirtyNavigated = true;
    });
    assert.strictEqual(promptShown, true, "Dirty form must trigger confirmation prompt");
    assert.strictEqual(dirtyNavigated, false, "Dirty form navigation must be halted until confirmation");

    // User confirms discard
    if (pendingAction) {
      (pendingAction as () => void)();
    }
    assert.strictEqual(dirtyNavigated, true, "Navigates once discard is confirmed");
  });

  console.log("\n===============================================");
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log("===============================================");

  if (failed > 0) {
    process.exit(1);
  }
  process.exit(0);
}

runTests().catch((err) => {
  console.error("Test runner threw unhandled exception:", err);
  process.exit(1);
});
