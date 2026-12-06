"use client";

import { useState } from "react";
import { useUIStore } from "@/stores/ui.store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ProfileSummaryCard() {
  const { profile, updateProfile } = useUIStore();
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);

  const handleSave = () => {
    if (!nameInput.trim() || !emailInput.trim()) return;
    updateProfile(nameInput.trim(), emailInput.trim());
    setIsEditing(false);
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
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsEditing(false)}
              className="h-8 rounded-lg text-xs"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              className="h-8 rounded-lg bg-[#5B21B6] text-xs text-white hover:bg-[#4C1D95]"
            >
              Save
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Circular Initials Avatar */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-sm font-extrabold text-[#6D28D9]">
              {profile.initials}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-extrabold text-slate-900">
                {profile.name}
              </h2>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {profile.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setNameInput(profile.name);
              setEmailInput(profile.email);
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
