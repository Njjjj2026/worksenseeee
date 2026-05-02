"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";

import ProfileHeader from "./panel/ProfileHeader";
import ProfileTabs from "./panel/ProfileTabs";
import SaveBar from "./panel/SaveBar";

import ProfileOverview from "./panel/sections/ProfileOverview";
import ProfileWork from "./panel/sections/ProfileWork";
import ProfileContact from "./panel/sections/ProfileContact";
import ProfileCareer from "./panel/sections/ProfileCareer";
import ProfileActivity from "./panel/sections/ProfileActivity";
import ProfilePerformance from "./panel/sections/ProfilePerformance";
import { motion } from "framer-motion";

type Props = {
  employee: any;
  onClose: () => void;
  onUpdated?: () => void;
  onOpenEmployee?: (id: number) => void;
  stackIndex?: number;
};

export default function EmployeePanel({
  employee,
  onClose,
  onUpdated,
  onOpenEmployee,
  stackIndex = 0
}: Props) {

  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [form, setForm] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("overview");

  /* ---------------- LOAD PROFILE ---------------- */

async function loadProfile() {
  try {
    // 🚀 FIX: skip API for new employee
    if (!employee?.id) {
      setProfile(employee);
      setForm(employee);
      return;
    }

    const res = await api.get(`/employee/${employee.id}/`);
    setProfile(res);
    setForm(res);

  } catch (e) {
    console.error("Profile load failed", e);
  }
}

  useEffect(() => {
    if (!employee) return;
    setTab("overview");
    loadProfile();
  }, [employee]);

  if (!employee || !profile || !form) return null;

/* ---------------- SAVE ---------------- */
  async function save() {
    setLoading(true);
    try {
      if (employee?.id) {
        // NO trailing slash here!
        await api.put(`/employees/${employee.id}`, form); 
      } else {
        await api.post(`/employees/`, form);
      }
      setProfile(form);
      setEditing(false);
      onUpdated?.();
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  /* ---------------- DELETE ---------------- */
  async function remove() {
    if (!confirm("Delete this employee?")) return;
    
    // 🛑 SAFETY CHECK: Ensure the ID actually exists before deleting
    console.log("Attempting to delete ID:", employee.id);
    if (!employee.id) {
      alert("Error: Employee ID is missing!");
      return;
    }

    setLoading(true);
    try {
      // NO trailing slash here!
      await api.delete(`/employee/${employee.id}`); 
      onUpdated?.();
      onClose();
    } catch (e) {
      console.error("Delete Error:", e);
      alert("Failed to delete. Check the console.");
    }
    setLoading(false);
  }
  /* ---------------- PARSE SKILLS ---------------- */

  let skills: string[] = [];
  try {
    if (profile.skills) skills = JSON.parse(profile.skills);
  } catch {
    skills = [];
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">

      {/* BACKDROP */}
      {stackIndex === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* PANEL */}
      <motion.div
        initial={{ x: 600 }}
        animate={{ x: 0 }}
        exit={{ x: 600 }}
        className="absolute top-0 h-full pointer-events-auto"
        style={{
          right: `${stackIndex * 48}px`,
          width: "620px"
        }}
      >
        <div className="h-full bg-[#0b0f1a] border-l border-white/10 flex flex-col">

          {/* HEADER */}
          <ProfileHeader
            profile={profile}
            editing={editing}
            setEditing={setEditing}
            onClose={onClose}
            onOpenEmployee={onOpenEmployee}
          />

          {/* TABS */}
          <ProfileTabs tab={tab} setTab={setTab} />

          {/* CONTENT */}
          <div className="flex-1 overflow-y-auto p-6">

            {tab === "overview" && (
              <ProfileOverview profile={profile} skills={skills} />
            )}

            {tab === "performance" && (
              <ProfilePerformance employeeId={employee.id} />
            )}

            {tab === "work" && (
              <ProfileWork form={form} editing={editing} setForm={setForm} />
            )}

            {tab === "contact" && (
              <ProfileContact form={form} editing={editing} setForm={setForm} />
            )}

            {tab === "career" && (
              <ProfileCareer profile={profile} />
            )}

            {tab === "activity" && (
              <ProfileActivity employeeId={employee.id} />
            )}

          </div>

          {/* SAVE BAR */}
          {editing && (
            <SaveBar loading={loading} save={save} remove={remove} />
          )}

        </div>
      </motion.div>

    </div>
  );
}