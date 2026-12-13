"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useAuthStore } from "@/stores/auth.store";
import { updateUserProfile } from "@/services/auth.api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ProfileSummaryCard() {
  const queryClient = useQueryClient();
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.name ?? "");
  const [emailInput, setEmailInput] = useState(user?.email ?? "");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateMutation = useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (updated) => {
      setUser(updated);
      setErrorMsg(null);
      setIsEditing(false);
      void queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
    onError: (err) => {
      if (err instanceof AxiosError) {
        const message = (err.response?.data as { message?: string } | undefined)
          ?.message;
        setErrorMsg(
          typeof message === "string" ? message : "Could not update profile."
        );
      } else {
        setErrorMsg("Could not update profile.");
      }
    },
  });

  if (!user) {
    return null;
  }

  const handleSave = () => {
    if (!nameInput.trim() || !emailInput.trim()) {
      setErrorMsg("Name and email cannot be empty.");
      return;
    }
    setErrorMsg(null);
    updateMutation.mutate({
      name: nameInput.trim(),
      email: emailInput.trim(),
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {isEditing ? (
        <div className="space-y-2.5">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Full Name
            </label>
            <Input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="h-9 rounded-lg border-slate-200 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Email Address
            </label>
            <Input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="h-9 rounded-lg border-slate-200 text-xs"
            />
          </div>

          {errorMsg && (
            <p className="text-[11px] font-medium text-rose-600">{errorMsg}</p>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setErrorMsg(null);
                setIsEditing(false);
              }}
              className="h-8 rounded-lg text-xs"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={updateMutation.isPending}
              onClick={handleSave}
              className="h-8 rounded-lg bg-[#5B21B6] text-xs text-white hover:bg-[#4C1D95]"
            >
              {updateMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-sm font-extrabold text-[#6D28D9]">
              {user.initials}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-extrabold text-slate-900">
                {user.name}
              </h2>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {user.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setNameInput(user.name);
              setEmailInput(user.email);
              setErrorMsg(null);
              setIsEditing(true);
            }}
            className="h-8 shrink-0 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
