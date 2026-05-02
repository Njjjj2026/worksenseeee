"use client";

export default function ProfileCareer({ profile }: any) {

  const experienceYears = profile.joining_date
    ? Math.max(0,
        Math.floor(
          (Date.now() - new Date(profile.joining_date).getTime()) /
          (1000 * 60 * 60 * 24 * 365)
        )
      )
    : 0;

  return (
    <div className="space-y-8">

      {/* EXPERIENCE */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">Experience</div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-3xl font-bold">{experienceYears} yrs</div>
          <div className="text-zinc-400 text-sm">at company</div>
        </div>
      </div>

      {/* CAREER PATH */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">Career Path</div>
        <div className="bg-white/5 rounded-xl p-4 space-y-2">
          <div className="text-zinc-300">
            Current Role: <span className="font-semibold">{profile.role}</span>
          </div>

          <div className="text-zinc-400 text-sm">
            Suggested Next Role:
          </div>

          <div className="text-lg font-semibold text-emerald-400">
            {suggestNextRole(profile.role)}
          </div>
        </div>
      </div>

      {/* SKILL GAP */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">Skill Gap Analysis</div>
        <div className="bg-white/5 rounded-xl p-4">
          {renderSkillGap(profile.skills)}
        </div>
      </div>

      {/* PROMOTION READINESS */}
      <div>
        <div className="text-indigo-300 font-semibold mb-3">Promotion Readiness</div>
        <div className="bg-white/5 rounded-xl p-4">
          {promotionMeter(experienceYears)}
        </div>
      </div>

    </div>
  );
}

/* ---------------- helpers ---------------- */

function suggestNextRole(role: string) {
  if (!role) return "—";

  const r = role.toLowerCase();

  if (r.includes("junior")) return role.replace(/junior/i, "Mid-level");
  if (r.includes("mid")) return role.replace(/mid/i, "Senior");
  if (r.includes("senior")) return "Team Lead";
  if (r.includes("lead")) return "Manager";

  return "Senior " + role;
}

function renderSkillGap(skillsRaw: string) {
  let skills: string[] = [];
  try { skills = JSON.parse(skillsRaw || "[]"); } catch {}

  if (skills.length === 0)
    return <div className="text-zinc-500">No skills data</div>;

  const recommended = ["Communication","Ownership","System Design","Leadership"];

  const missing = recommended.filter(r =>
    !skills.some(s => s.toLowerCase().includes(r.toLowerCase()))
  );

  return (
    <div className="flex flex-wrap gap-2">
      {missing.map((m,i)=>(
        <span key={i} className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-sm">
          {m}
        </span>
      ))}
    </div>
  );
}

function promotionMeter(years:number){
  const level = years >=4 ? 90 : years>=2 ? 60 : 30;

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>Readiness</span>
        <span>{level}%</span>
      </div>
      <div className="w-full h-3 bg-white/10 rounded-full">
        <div
          style={{width:`${level}%`}}
          className="h-3 bg-emerald-500 rounded-full transition-all"
        />
      </div>
    </div>
  );
}