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
}

export default GoalForm;
