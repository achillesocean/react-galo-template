import type { ReactNode } from "react";
import { type FormContext } from "../types/formContext";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormProps,
} from "react-hook-form";
import { ZodSchema } from "zod";
import type { ButtonProps, IconButtonProps } from "@mui/material";
import { Button, Grid, Grid2, IconButton, Typography } from "@mui/material";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import { zodResolver } from "@hookform/resolvers/zod";
import { d } from "@/utils/dictionary";

type FormProps<T extends FieldValues> = {
  children: ReactNode;
  schema: ZodSchema<T>;
  title?: string;
  onSubmit: SubmitHandler<T>;
  onError?: SubmitErrorHandler<T>;
  slotProps?: {
    submitButtonProps?: ButtonProps;
    resetButtonProps?: Partial<IconButtonProps>;
    formContainerProps?: Partial<typeof Grid>;
  };
  showResetButton?: boolean;
  mode?: UseFormProps<T>["mode"];
  submitButtonText?: string;
  values?: UseFormProps<T>["values"];
  defaultValues?: DefaultValues<T>;
  readOnly?: boolean;
};

const Form = <T extends FieldValues>({
  children,
  title,
  schema,
  onSubmit,
  onError,
  slotProps,
  showResetButton = true,
  mode = "all",
  submitButtonText,
  values,
  defaultValues,
  readOnly = false,
}: FormProps<T>) => {
  const form = useForm<T>({
    mode,
    values,
    defaultValues,
    resolver: zodResolver(schema),
  });

  const extendedForm: FormContext<T> = {
    ...form,
    readonly: readOnly,
  };

  return (
    <FormProvider {...extendedForm}>
      <Grid2
        container
        spacing={2}
        component="form"
        {...slotProps?.formContainerProps}
      >
        {title && (
          <Grid2
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
            size={{ xs: 12 }}
          >
            <Typography variant="h6">{title}</Typography>
            {showResetButton && !readOnly && (
              <IconButton color="inherit" {...slotProps?.resetButtonProps}>
                <RestartAltOutlinedIcon />
              </IconButton>
            )}
          </Grid2>
        )}

        {children}

        {!readOnly && (
          <Grid2 offset="auto">
            <Button
              type="submit"
              variant="contained"
              {...slotProps?.submitButtonProps}
            >
              {submitButtonText ??
                slotProps?.submitButtonProps?.children ??
                d.submit}
            </Button>
          </Grid2>
        )}
      </Grid2>
    </FormProvider>
  );
};

export { Form };
