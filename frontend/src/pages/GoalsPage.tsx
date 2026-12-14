import GoalForm from "@/components/GoalForm";
import Navbar from "@/components/Navbar";
import { useGoals } from "@/hooks/useGoals";
import { useLanguages } from "@/hooks/useLanguages";
import type { GoalFormData } from "@/types/goal.schemas";
import type { WeeklyGoalResponse } from "@/types/goal.types";
import { useState } from "react";

function GoalsPage() {
  const { goals, isLoading, error, upsertMutation, deleteMutation } =
    useGoals();
  const { languages } = useLanguages();

  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<WeeklyGoalResponse | null>(
    null,
  );

  const handleSave = (data: GoalFormData) => {
    upsertMutation.mutate(data, {
      onSuccess: () => {
        setShowForm(false);
        setEditingGoal(null);
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this goal?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading goals...</p>;
  if (error) return <p>Error loading goals.</p>;

  return (
    <div>
      <Navbar />
      <h1>My Goals</h1>
      <button onClick={() => setShowForm(true)} className="btn-primary">
        + Add Goal
      </button>

      {showForm && (
        <GoalForm
          onSubmit={handleSave}
          onCancel={() => setShowForm(false)}
          isPending={upsertMutation.isPending}
          languages={languages ?? []}
        />
      )}

      {goals && goals.length > 0 ? (
        <div className="goal-list">
          {goals.map((goal) => (
            <div key={goal.id} className="goal-card">
              <div className="goal-info">
                <span>{goal.languageName}</span>
                <span>{goal.targetMinutes} min/week</span>
              </div>
              <div className="goal-actions">
                <button
                  onClick={() => setEditingGoal(goal)}
                  className="btn-small"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(goal.id)}
                  className="btn-small btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No goals yet. Add your first one!</p>
      )}

      {editingGoal && (
        <GoalForm
          onSubmit={handleSave}
          onCancel={() => setEditingGoal(null)}
          initialData={editingGoal}
          isPending={upsertMutation.isPending}
          languages={languages ?? []}
        />
      )}
    </div>
  );
}

export default GoalsPage;
