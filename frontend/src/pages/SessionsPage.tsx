import { getSkills } from "@/api/skillApi";
import Navbar from "@/components/Navbar";
import SessionForm from "@/components/SessionForm";
import { useLanguages } from "@/hooks/useLanguages";
import { useSessions } from "@/hooks/useSessions";
import type { SessionFormData } from "@/types/session.schemas";
import {
  type StudySessionResponse,
  type SessionFilters,
} from "@/types/session.types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function SessionsPage() {
  const [filters, setFilters] = useState<SessionFilters>({ page: 0, size: 10 });
  const {
    sessions,
    isLoading,
    error,
    isPlaceholderData,
    createMutation,
    updateMutation,
    deleteMutation,
  } = useSessions(filters);
  const { languages } = useLanguages();
  const { data: skills } = useQuery({
    queryKey: ["skills"],
    queryFn: getSkills,
  });
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] =
    useState<StudySessionResponse | null>(null);

  const handleCreate = (data: SessionFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setShowForm(false);
      },
    });
  };

  const handleUpdate = (data: SessionFormData) => {
    if (editingSession) {
      updateMutation.mutate(
        { id: editingSession.id, data },
        {
          onSuccess: () => {
            setEditingSession(null);
          },
        },
      );
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this session?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleFilterChange = (patch: Partial<SessionFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch, page: 0 }));
  };

  if (isLoading) return <p>Loading sessions...</p>;
  if (error) return <p>Error loading sessions.</p>;

  return (
    <div>
      <Navbar />
      <h1>My Sessions</h1>
      <button onClick={() => setShowForm(true)} className="btn-primary">
        + Add Session
      </button>

      {showForm && (
        <SessionForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          isPending={createMutation.isPending}
          languages={languages ?? []}
          skills={skills ?? []}
        />
      )}

      <div className="filter-bar">
        <select
          value={filters.languageId ?? ""}
          onChange={(e) =>
            handleFilterChange({
              languageId: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        >
          <option value="">All languages</option>
          {(languages ?? []).map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>

        <select
          value={filters.skillId ?? ""}
          onChange={(e) =>
            handleFilterChange({
              skillId: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        >
          <option value="">All skills</option>
          {(skills ?? []).map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.from ?? ""}
          onChange={(e) =>
            handleFilterChange({ from: e.target.value || undefined })
          }
        />
        <input
          type="date"
          value={filters.to ?? ""}
          onChange={(e) =>
            handleFilterChange({ to: e.target.value || undefined })
          }
        />
      </div>

      {sessions && sessions.content.length > 0 ? (
        <div className="session-list">
          {sessions.content.map((s) => (
            <div key={s.id} className="session-card">
              <div className="session-info">
                <span>{s.date}</span>
                <span>
                  {s.languageName} · {s.skillName}
                </span>
                <span>{s.durationMinutes} min</span>
                {s.notes && <p>{s.notes}</p>}
              </div>
              <div className="session-actions">
                <button
                  onClick={() => setEditingSession(s)}
                  className="btn-small"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="btn-small btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No sessions yet. Log your first one!</p>
      )}

      <div className="pagination">
        <button
          disabled={sessions?.first || isPlaceholderData}
          onClick={() => setFilters((p) => ({ ...p, page: (p.page ?? 0) - 1 }))}
        >
          Previous
        </button>
        <span>
          Page {(sessions?.number ?? 0) + 1} of {sessions?.totalPages ?? 1}
        </span>
        <button
          disabled={sessions?.last || isPlaceholderData}
          onClick={() => setFilters((p) => ({ ...p, page: (p.page ?? 0) + 1 }))}
        >
          Next
        </button>
      </div>

      {editingSession && (
        <SessionForm
          onSubmit={handleUpdate}
          onCancel={() => setEditingSession(null)}
          initialData={editingSession}
          isPending={updateMutation.isPending}
          languages={languages ?? []}
          skills={skills ?? []}
        />
      )}
    </div>
  );
}

export default SessionsPage;
