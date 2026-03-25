import React from "react";
import { useTranslation } from "react-i18next";

const skillDetails = {
  React: {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_react_involve_1", "skill_react_involve_2"] },
      { company: "OrderNow", role: "Fullstack Developer", period: "Sep 2024 - Aug 2025", highlights: ["skill_react_ordernow_1"] },
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_react_vinciblock_1"] },
      { company: "GlobalLogic", role: "Full Stack Developer", period: "Aug 2022 - May 2023", highlights: ["skill_react_globallogic_1"] },
    ],
  },
  "Next.js": {
    experience: [
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_nextjs_vinciblock_1"] },
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_nextjs_freelance_1"] },
    ],
  },
  TypeScript: {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_ts_involve_1"] },
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_ts_vinciblock_1"] },
    ],
  },
  "Tailwind CSS": {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_tailwind_involve_1"] },
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_tailwind_freelance_1"] },
    ],
  },
  "Node.js": {
    experience: [
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_node_vinciblock_1"] },
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_node_freelance_1"] },
    ],
  },
  "Nest.js": {
    experience: [
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_nest_vinciblock_1"] },
    ],
  },
  Python: {
    experience: [
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_python_freelance_1"] },
    ],
  },
  FastAPI: {
    experience: [
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_fastapi_freelance_1"] },
    ],
  },
  Java: {
    experience: [
      { company: "OrderNow", role: "Fullstack Developer", period: "Sep 2024 - Aug 2025", highlights: ["skill_java_ordernow_1", "skill_java_ordernow_2"] },
    ],
  },
  "Spring Boot": {
    experience: [
      { company: "OrderNow", role: "Fullstack Developer", period: "Sep 2024 - Aug 2025", highlights: ["skill_springboot_ordernow_1"] },
    ],
  },
  PostgreSQL: {
    experience: [
      { company: "OrderNow", role: "Fullstack Developer", period: "Sep 2024 - Aug 2025", highlights: ["skill_postgres_ordernow_1"] },
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_postgres_freelance_1"] },
    ],
  },
  MongoDB: {
    experience: [
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_mongo_vinciblock_1"] },
    ],
  },
  Firebase: {
    experience: [
      { company: "Freelance", role: "Full Stack Developer", period: "Aug 2021 - Jan 2023", highlights: ["skill_firebase_freelance_1"] },
    ],
  },
  Docker: {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_docker_involve_1"] },
      { company: "OrderNow", role: "Fullstack Developer", period: "Sep 2024 - Aug 2025", highlights: ["skill_docker_ordernow_1"] },
    ],
  },
  Git: {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_git_involve_1"] },
      { company: "VinciBlock", role: "Full Stack Developer", period: "Apr 2023 - Aug 2024", highlights: ["skill_git_vinciblock_1"] },
      { company: "GlobalLogic", role: "Full Stack Developer", period: "Aug 2022 - May 2023", highlights: ["skill_git_globallogic_1"] },
    ],
  },
  "Claude AI": {
    experience: [
      { company: "Involve, LLC", role: "React Developer", period: "Aug 2025 - Present", highlights: ["skill_claude_involve_1"] },
    ],
  },
};

export const SkillModal = ({ skill, onClose }) => {
  const { t } = useTranslation();
  const detail = skillDetails[skill.title];

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto bg-slate-900 border border-blue-500/30 rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg border border-blue-500/30 text-slate-400 hover:text-white hover:border-blue-500 transition-all"
        >
          &times;
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
            <div className="scale-90">{skill.Icon}</div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">{skill.title}</h3>
            <p className="text-sm text-slate-400">{t("skill_modal_subtitle")}</p>
          </div>
        </div>

        <div className="space-y-5">
          {detail.experience.map((exp, i) => (
            <div key={i} className="border-l-2 border-blue-500/30 pl-4">
              <div className="flex items-center justify-between mb-1">
                <h5 className="font-semibold text-white text-[15px]">{exp.company}</h5>
                <span className="text-xs text-slate-500">{exp.period}</span>
              </div>
              <p className="text-xs text-blue-400 mb-2">{exp.role}</p>
              <ul className="space-y-1">
                {exp.highlights.map((key, j) => (
                  <li key={j} className="text-sm text-slate-400 flex gap-2">
                    <span className="text-blue-500 mt-1 shrink-0">•</span>
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
