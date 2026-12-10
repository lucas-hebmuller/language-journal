import { goalSchema, type GoalFormData } from "@/types/goal.schemas";
import type { WeeklyGoalResponse } from "@/types/goal.types";
import type { LanguageResponse } from "@/types/language.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface GoalFormProps {
  onSubmit: (data: GoalFormData) => void;
  onCancel: () => void;
  initialData?: WeeklyGoalResponse;
  isPending: boolean;
  languages: LanguageResponse[];
}

function GoalForm({
  onSubmit,
  onCancel,
  initialData,
  isPending,
  languages,
}: GoalFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof goalSchema>, unknown, z.output<typeof goalSchema>>(
    {
      resolver: zodResolver(goalSchema),
      defaultValues: {
        languageId: initialData?.languageId ?? 0,
        targetMinutes: initialData?.targetMinutes ?? 0,
      },
    },
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="languageId">Language</label>
        <select id="languageId" {...register("languageId")}>
          <option value="">Select a language...</option>
          {languages.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.name}
            </option>
          ))}
        </select>
        {errors.languageId && (
          <span className="field-error">{errors.languageId.message}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="targetMinutes">Target in minutes</label>
        <input
          type="number"
          id="targetMinutes"
          {...register("targetMinutes")}
        />
        {errors.targetMinutes && (
          <span className="field-error">{errors.targetMinutes.message}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={isPending}>
          {isPending ? "Saving" : initialData ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export default GoalForm;
