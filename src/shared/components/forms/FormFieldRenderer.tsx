import { type Control, Controller, type FieldValues } from "react-hook-form"
import { Input } from "@/shared/components/ui/input"
import { Textarea } from "@/shared/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/shared/components/ui/select"
import { Checkbox } from "@/shared/components/ui/checkbox"
import { Label } from "@/shared/components/ui/label"
import type { FormField } from "./types"

type Props<T extends FieldValues> = {
  field: FormField
  control: Control<T>
}

export function FormFieldRenderer<T extends FieldValues>({
  field,
  control,
}: Props<T>) {
  return (
    <Controller
      name={field.name as any}
      control={control}
      render={({ field: rhfField, fieldState }) => (
        <div className="space-y-1">
          <Label>{field.label}</Label>

          {(field.type === "text" ||
            field.type === "email" ||
            field.type === "phone") && (
            <Input {...rhfField} placeholder={field.placeholder} />
          )}

          {field.type === "textarea" && <Textarea {...rhfField} />}

          {field.type === "select" && field.options && (
            <Select
              value={rhfField.value}
              onValueChange={rhfField.onChange}
            >
              <SelectTrigger>
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {field.options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {field.type === "checkbox" && (
            <Checkbox
              checked={!!rhfField.value}
              onCheckedChange={rhfField.onChange}
            />
          )}

          {fieldState.error && (
            console.log("FIELD ERROR", field.name, fieldState.error),
            <p className="text-sm text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}
