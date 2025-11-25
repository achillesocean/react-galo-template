import { type UseFormReturn } from "react-hook-form";

type FormContext<T extends Record<string, unknown>> = UseFormReturn<T> & {
  readonly: boolean; // indicates whether the form is in readonly mode.
};

export { type FormContext };
