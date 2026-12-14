import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Like Validators.required, but also rejects text made only of spaces. */
export function requiredText(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { required: true };
}

/** Today in the user's timezone as YYYY-MM-DD, the format of date inputs. */
export const today = () => new Date().toLocaleDateString('en-CA');

export function notInThePast(control: AbstractControl<string>): ValidationErrors | null {
  return control.value && control.value < today() ? { past: true } : null;
}

export function errorMessage(control: AbstractControl, label: string): string | null {
  const errors = control.errors;
  if (!control.touched || !errors) return null;

  if (errors['required']) return `${label} is required`;
  if (errors['maxlength']) return `${label} is too long`;
  if (errors['min']) return `${label} must be at least ${errors['min'].min}`;
  if (errors['max']) return `${label} must be at most ${errors['max'].max}`;
  if (errors['past']) return `${label} cannot be in the past`;
  return `${label} is not valid`;
}
