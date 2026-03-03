import {
  useForm,
  type FieldValues,
  type SubmitHandler,
  type DefaultValues,
} from "react-hook-form"
import { Button } from "@/shared/components/ui/button"
import { FormFieldRenderer } from "./FormFieldRenderer"
import type { FormField } from "./types"
import type { Resolver } from "react-hook-form"

type DynamicFormProps<T extends FieldValues> = {
  schema: FormField[]
  onSubmit: SubmitHandler<T>
  defaultValues?: DefaultValues<T>
  resolver?: Resolver<T> 
  submitLabel?: string
}

export function DynamicForm<T extends FieldValues>({
  schema,
  onSubmit,
  defaultValues,
  resolver,
  submitLabel = "Save",
}: DynamicFormProps<T>) {
  const { control, handleSubmit } = useForm<T>({
    defaultValues,
    resolver,
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-xl"
    >
      {schema.map((field) => (
        <FormFieldRenderer<T>
          key={field.name}
          field={field}
          control={control}
        />
      ))}

      <div className="pt-4">
        <Button type="submit" className="bg-violet-600 hover:bg-violet-700">
          {submitLabel}
        </Button>
      </div>
    </form>
    
  )
}
