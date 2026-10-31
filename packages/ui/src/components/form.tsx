"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
  useForm,
  UseFormProps,
  UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, AlertTriangle, ChevronRight, ChevronLeft, Save } from "lucide-react";
import { cn } from "@ayursetu/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import { Button } from "./button";

// ---------------------------------------------------------------------------
// SHADCN / RADIX FORM WRAPPERS & CONTEXTS
// ---------------------------------------------------------------------------

export const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
);

export const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
);

export const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField must be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

export const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-1.5", className)} {...props} />
    </FormItemContext.Provider>
  );
});
FormItem.displayName = "FormItem";

export const FormLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }
>(({ className, required, children, ...props }, ref) => {
  const { error, formItemId } = useFormField();

  return (
    <label
      ref={ref}
      className={cn(
        "text-sm font-semibold tracking-tight text-[#0f2a1e] flex items-center gap-1",
        error && "text-[#a33a2b]",
        className,
      )}
      htmlFor={formItemId}
      {...props}
    >
      {children}
      {required && <span className="text-[#a33a2b] font-bold" aria-hidden="true">*</span>}
    </label>
  );
});
FormLabel.displayName = "FormLabel";

export const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        !error
          ? formDescriptionId
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={Boolean(error)}
      {...props}
    />
  );
});
FormControl.displayName = "FormControl";

export const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField();

  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn("text-[13px] text-[#5a6a60] leading-normal", className)}
      {...props}
    />
  );
});
FormDescription.displayName = "FormDescription";

export const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message) : children;

  if (!body) {
    return null;
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      role="alert"
      className={cn(
        "text-xs font-medium text-[#a33a2b] flex items-center gap-1.5 mt-1 animate-in fade-in-50",
        className,
      )}
      {...props}
    >
      <AlertTriangle className="h-3.5 w-3.5 flex-none" />
      <span>{body}</span>
    </p>
  );
});
FormMessage.displayName = "FormMessage";

// ---------------------------------------------------------------------------
// TYPED ZOD RESOLVER HOOK
// ---------------------------------------------------------------------------

/**
 * Enhanced React Hook Form hook pre-wired with Zod validation and 'onBlur' mode.
 */
export function useZodForm<TSchema extends z.ZodType<FieldValues>>(
  schema: TSchema,
  options?: Omit<UseFormProps<z.infer<TSchema>>, "resolver">,
): UseFormReturn<z.infer<TSchema>> {
  return useForm<z.infer<TSchema>>({
    resolver: zodResolver(schema),
    mode: options?.mode ?? "onBlur",
    ...options,
  });
}

// ---------------------------------------------------------------------------
// UNSAVED CHANGES WARNING & CONFIRMATION DIALOG
// ---------------------------------------------------------------------------

export interface UseUnsavedChangesOptions {
  isDirty: boolean;
  enabled?: boolean;
  message?: string;
}

/**
 * Hook to guard against accidental page leaves or navigation when form is dirty.
 */
export function useUnsavedChanges({
  isDirty,
  enabled = true,
  message = "You have unsaved changes. Are you sure you want to leave?",
}: UseUnsavedChangesOptions) {
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [pendingAction, setPendingAction] = React.useState<(() => void) | null>(null);

  React.useEffect(() => {
    if (!enabled || !isDirty) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = message;
      return message;
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty, enabled, message]);

  const confirmNavigation = (action: () => void) => {
    if (isDirty && enabled) {
      setPendingAction(() => action);
      setShowPrompt(true);
    } else {
      action();
    }
  };

  const handleDiscard = () => {
    setShowPrompt(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  const handleCancel = () => {
    setShowPrompt(false);
    setPendingAction(null);
  };

  return {
    showPrompt,
    setShowPrompt,
    confirmNavigation,
    handleDiscard,
    handleCancel,
  };
}

export interface UnsavedChangesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirmDiscard: () => void;
  title?: string;
  description?: string;
}

export function UnsavedChangesDialog({
  open,
  onOpenChange,
  onConfirmDiscard,
  title = "Discard Unsaved Changes?",
  description = "You have unsaved changes in this form. If you navigate away or close this view, all entered information will be discarded.",
}: UnsavedChangesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6ecd9] text-[#8b5a09]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-[#0d3d29]">{title}</DialogTitle>
              <DialogDescription className="text-sm text-[#5a6a60] mt-1">{description}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <DialogFooter className="flex gap-2 sm:justify-end mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Continue Editing
          </Button>
          <Button
            type="button"
            className="bg-[#a33a2b] hover:bg-[#852a1d] text-white"
            onClick={onConfirmDiscard}
          >
            Discard Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// MULTI-STEP WIZARD FORM CONTAINER
// ---------------------------------------------------------------------------

export interface WizardStepConfig<TValues extends FieldValues = FieldValues> {
  id: string;
  title: string;
  subtitle?: string;
  fields?: FieldPath<TValues>[];
}

export interface WizardContainerProps<TValues extends FieldValues = FieldValues> {
  steps: WizardStepConfig<TValues>[];
  currentStepIndex: number;
  onStepChange: (newIndex: number) => void;
  onValidateStep?: (stepIndex: number) => Promise<boolean> | boolean;
  onSubmit: () => void | Promise<void>;
  onSaveDraft?: () => void;
  isSubmitting?: boolean;
  isSavingDraft?: boolean;
  children: React.ReactNode;
  storageKey?: string;
  className?: string;
}

export function WizardContainer<TValues extends FieldValues = FieldValues>({
  steps,
  currentStepIndex,
  onStepChange,
  onValidateStep,
  onSubmit,
  onSaveDraft,
  isSubmitting = false,
  isSavingDraft = false,
  children,
  className,
}: WizardContainerProps<TValues>) {
  const totalSteps = steps.length;
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  const handleNext = async () => {
    if (onValidateStep) {
      const isValid = await onValidateStep(currentStepIndex);
      if (!isValid) return;
    }
    if (currentStepIndex < totalSteps - 1) {
      onStepChange(currentStepIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      onStepChange(currentStepIndex - 1);
    }
  };

  return (
    <div className={cn("w-full max-w-4xl mx-auto space-y-6", className)}>
      {/* Step Header & Progress Bar */}
      <div className="rounded-[14px] border border-[#e2e9df] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#8b5a09] bg-[#f6ecd9] px-2.5 py-1 rounded-full">
              Step {currentStepIndex + 1} of {totalSteps}
            </span>
            <h2 className="text-xl font-bold text-[#0d3d29] mt-2 font-display">
              {steps[currentStepIndex]?.title}
            </h2>
            {steps[currentStepIndex]?.subtitle && (
              <p className="text-sm text-[#5a6a60] mt-0.5">
                {steps[currentStepIndex].subtitle}
              </p>
            )}
          </div>
          {onSaveDraft && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSavingDraft || isSubmitting}
              onClick={onSaveDraft}
              className="gap-2 text-[#0d3d29] border-[#c9d6c6]"
            >
              <Save className="h-4 w-4 text-[#8b5a09]" />
              {isSavingDraft ? "Saving..." : "Save Draft"}
            </Button>
          )}
        </div>

        {/* Linear Progress Indicator */}
        <div className="w-full bg-[#eff5e9] h-2 rounded-full overflow-hidden mb-6">
          <div
            className="bg-gradient-to-r from-[#0d3d29] to-[#297148] h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Breadcrumbs / Indicators */}
        <ol className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <li
                key={step.id}
                className={cn(
                  "flex items-center gap-2 p-2 rounded-[8px] text-xs transition-colors",
                  isCurrent && "bg-[#eff5e9] font-semibold text-[#0d3d29] ring-1 ring-[#297148]/30",
                  isCompleted && "text-[#2f7d3e]",
                  !isCurrent && !isCompleted && "text-[#5a6a60] opacity-60",
                )}
              >
                <div
                  className={cn(
                    "flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold",
                    isCompleted && "bg-[#2f7d3e] text-white",
                    isCurrent && "bg-[#0d3d29] text-white ring-2 ring-[#dae8c3]",
                    !isCurrent && !isCompleted && "border border-[#e2e9df] bg-white text-[#5a6a60]",
                  )}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </div>
                <span className="truncate">{step.title}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Form Step Body */}
      <div className="rounded-[14px] border border-[#e2e9df] bg-white p-6 shadow-sm">
        {children}
      </div>

      {/* Wizard Footer Controls */}
      <div className="flex items-center justify-between p-2">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          disabled={isFirstStep || isSubmitting}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        {isLastStep ? (
          <Button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting}
            className="gap-2 bg-gradient-to-r from-[#0d3d29] to-[#145537] text-white px-6 font-semibold"
          >
            {isSubmitting ? "Submitting Application..." : "Submit Application"}
            <Check className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleNext}
            disabled={isSubmitting}
            className="gap-2 bg-[#0d3d29] hover:bg-[#145537] text-white px-6 font-semibold"
          >
            Next Step
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5-STEP AYUSH SELLER & REGULATORY WIZARD SCHEMAS
// ---------------------------------------------------------------------------

export const sellerRegistrationWizardSteps: WizardStepConfig[] = [
  { id: "business", title: "Business Profile", subtitle: "Company name, PAN, and registered address" },
  { id: "licensing", title: "AYUSH Licenses", subtitle: "Form 25D, GMP and Drug Manufacturing credentials" },
  { id: "gmp", title: "Schedule T GMP", subtitle: "Facility compliance, QA manager, and inspection history" },
  { id: "formulations", title: "Formulations", subtitle: "Samhita references, Schedule E1 disclosure, and product catalog" },
  { id: "review", title: "Statutory Review", subtitle: "DPDPA consent, officer declaration, and submission" },
];

export const regulatoryIntakeWizardSteps: WizardStepConfig[] = [
  { id: "intake-type", title: "Application Type", subtitle: "New license, renewal, or formulation endorsement" },
  { id: "applicant", title: "Manufacturer Info", subtitle: "Licensee profile, organization, and premises" },
  { id: "formulation-details", title: "Formulation Dossier", subtitle: "Ingredients, Shloka concordances, and heavy metals" },
  { id: "testing-lab", title: "Quality & Testing", subtitle: "COA documents and NABL accredited lab certificates" },
  { id: "declaration", title: "Declaration & Review", subtitle: "Rule 161 compliance, Schedule E1 confirmation, and final submission" },
];

