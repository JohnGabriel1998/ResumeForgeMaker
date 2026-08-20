import type { ReactNode } from "react";
import { ProjectsBody } from "@/components/resume/shared/content";
import type { TemplateProps } from "@/features/templates/types";
import type { LanguageItem, SectionKey } from "@/types/resume";

const LANGUAGE_LABELS: Record<LanguageItem["proficiency"], string> = {
  elementary: "日常会話",
  limited: "日常会話・メール",
  professional: "ビジネス会話",
  "full-professional": "会議・商談",
  native: "ネイティブ",
};

const GENDER_LABELS: Record<string, string> = {
  male: "男性",
  female: "女性",
  other: "その他",
  "prefer not to say": "無回答",
};

const EMPLOYMENT_LABELS: Record<string, string> = {
  intern: "インターン",
  internship: "インターン",
  "full-time": "正社員",
  "full time": "正社員",
  contract: "契約社員",
  freelance: "フリーランス",
  parttime: "パート・アルバイト",
  "part-time": "パート・アルバイト",
};

function jpYearMonth(value: string) {
  if (!value) return "";
  const [year, month] = value.split("-");
  if (!year) return "";
  return month ? `${year}年${Number(month)}月` : `${year}年`;
}

function jpDate(value: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!year) return "";
  if (month && day) return `${year}年${Number(month)}月${Number(day)}日`;
  return jpYearMonth(value);
}

function ageLabel(value: string) {
  if (!value) return "";
  const birth = new Date(`${value}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return `満${age}歳`;
}

function periodLabel(start: string, end: string, current = false) {
  const from = jpYearMonth(start);
  const to = current ? "在籍中" : jpYearMonth(end);
  if (!from && !to) return "";
  if (!from) return to;
  if (!to) return from;
  return `${from} 〜 ${to}`;
}

function displayGender(value: string) {
  return GENDER_LABELS[value.trim().toLowerCase()] ?? value;
}

function displayEmployment(value: string) {
  return EMPLOYMENT_LABELS[value.trim().toLowerCase()] ?? value;
}

function relocationLabel(value: string) {
  if (value === "Possible depending on conditions") return "条件によっては転勤可";
  if (value === "Possible") return "転勤可";
  if (value === "Not possible") return "転勤不可";
  return value;
}

function visible(sections: SectionKey[], key: SectionKey) {
  return sections.includes(key);
}

function SideLabel({ text }: { text: string }) {
  return (
    <div className="flex w-[1.45em] shrink-0 flex-col items-center justify-center self-stretch bg-[var(--resume-color)] px-[0.12em] py-[0.35em] text-[0.7em] font-semibold leading-[1.2] text-white">
      {text.split("").map((char, index) => (
        <span key={`${char}-${index}`}>{char}</span>
      ))}
    </div>
  );
}

function Rail({
  label,
  children,
  ats,
  keepTogether = true,
}: {
  label: string;
  children: ReactNode;
  ats: boolean;
  keepTogether?: boolean;
}) {
  if (ats) {
    return (
      <section className={keepTogether ? "break-inside-avoid" : undefined}>
        <h2 className="mb-[0.3em] border-b border-current pb-[0.1em] text-[length:var(--resume-heading-size)] font-semibold">
          {label}
        </h2>
        {children}
      </section>
    );
  }

  return (
    <section
      className={`flex items-stretch overflow-hidden border border-[color:var(--resume-color)] ${keepTogether ? "break-inside-avoid" : ""}`}
    >
      <SideLabel text={label} />
      <div className="min-w-0 flex-1 p-[0.45em]">{children}</div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[6.2em_minmax(0,1fr)] border-b border-neutral-300 text-[0.92em] last:border-b-0">
      <dt className="bg-neutral-100 px-[0.45em] py-[0.28em] font-medium">{label}</dt>
      <dd className="px-[0.5em] py-[0.28em]">{value}</dd>
    </div>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: Array<Array<ReactNode>>;
}) {
  if (rows.length === 0) return null;
  return (
    <table className="w-full border-collapse text-left text-[0.88em]">
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} className="border border-neutral-300 bg-neutral-100 px-[0.4em] py-[0.22em] font-semibold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="border border-neutral-300 px-[0.4em] py-[0.22em] align-top">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function BlockHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-[0.35em] border-b-2 border-[color:var(--resume-color)] pb-[0.12em] text-[length:var(--resume-heading-size)] font-semibold">
      {children}
    </h2>
  );
}

export function JapanResumeTemplate({ content, design, sections }: TemplateProps) {
  const { personal } = content;
  const prefs = content.preferences ?? {
    targetPosition: "Software Engineer",
    companyType: "",
    jobDescription: "",
    showNativeName: true,
    showKanaName: true,
    showBirthDate: false,
    showGender: false,
    showNationality: false,
    showVisa: false,
  };
  const ats = design.atsFriendly;
  const birthDisplay = personal.birthDate
    ? [jpDate(personal.birthDate), ageLabel(personal.birthDate) ? `（${ageLabel(personal.birthDate)}）` : ""]
        .filter(Boolean)
        .join("")
    : "";

  return (
    <div className="flex min-h-full flex-col gap-[0.7em] text-[0.97em]">
      <header className="flex items-end justify-between border-b-2 border-[color:var(--resume-color)] pb-[0.25em]">
        <p className="text-[1.05em] font-semibold tracking-[0.18em]">レジュメ</p>
        {personal.title ? <p className="text-[0.82em] opacity-80">{personal.title}</p> : null}
      </header>

      <Rail label="基本情報" ats={ats}>
        <div className="mb-[0.45em]">
          {prefs.showNativeName && personal.nativeName ? (
            <p className="text-[1.15em] font-semibold">{personal.nativeName}</p>
          ) : null}
          {prefs.showKanaName && personal.kanaName ? (
            <p className="text-[1.55em] leading-tight font-semibold tracking-wide">{personal.kanaName}</p>
          ) : null}
          <h1 className={`leading-tight font-semibold ${personal.kanaName && prefs.showKanaName ? "mt-[0.1em] text-[1.05em]" : "text-[1.55em]"}`}>
            {personal.fullName || "Your Name"}
          </h1>
        </div>
        <dl className="overflow-hidden border border-neutral-300">
          <InfoRow label="生年月日" value={prefs.showBirthDate ? birthDisplay : undefined} />
          <InfoRow label="性別" value={prefs.showGender ? displayGender(personal.gender) : undefined} />
          <InfoRow label="国籍" value={prefs.showNationality ? personal.nationality : undefined} />
          <InfoRow label="在留資格" value={prefs.showVisa ? personal.visaStatus : undefined} />
          <InfoRow label="日本語レベル" value={personal.japaneseLevel} />
          <InfoRow label="電話番号" value={personal.phone} />
          <InfoRow label="メールアドレス" value={personal.email} />
          <InfoRow label="現住所" value={personal.location} />
          {personal.website ? (
            <InfoRow label="Webサイト" value={personal.website.replace(/^https?:\/\//, "").replace(/\/$/, "")} />
          ) : null}
          {personal.linkedin ? (
            <InfoRow label="LinkedIn" value={personal.linkedin.replace(/^https?:\/\//, "").replace(/\/$/, "")} />
          ) : null}
          {personal.github ? (
            <InfoRow label="GitHub" value={personal.github.replace(/^https?:\/\//, "").replace(/\/$/, "")} />
          ) : null}
        </dl>
      </Rail>

      {personal.title || personal.desiredLocations || personal.relocation ? (
        <Rail label="希望職種" ats={ats}>
          <dl className="overflow-hidden border border-neutral-300">
            <InfoRow label="職種" value={personal.title} />
            <InfoRow label="希望勤務地" value={personal.desiredLocations} />
            <InfoRow label="転勤可否" value={personal.relocation ? relocationLabel(personal.relocation) : undefined} />
          </dl>
        </Rail>
      ) : null}

      {(visible(sections, "summary") && content.summary.trim()) || (content.selfPr ?? "").trim() ? (
        <Rail label="職務要約" ats={ats} keepTogether={false}>
          {visible(sections, "summary") && content.summary.trim() ? (
            <div className={(content.selfPr ?? "").trim() ? "mb-[0.55em]" : undefined}>
              <p className="mb-[0.2em] text-[0.92em] font-semibold">職務要約</p>
              <p className="whitespace-pre-wrap">{content.summary}</p>
            </div>
          ) : null}
          {(content.selfPr ?? "").trim() ? (
            <div>
              <p className="mb-[0.2em] text-[0.92em] font-semibold">自己PR</p>
              <p className="whitespace-pre-wrap">{content.selfPr}</p>
            </div>
          ) : null}
        </Rail>
      ) : null}

      {visible(sections, "experience") && content.experience.length > 0 ? (
        <Rail label="職務経歴" ats={ats} keepTogether={false}>
          <DataTable
            headers={["会社名", "期間", "職種・雇用形態"]}
            rows={content.experience.map((item) => [
              item.company,
              periodLabel(item.startDate, item.endDate, item.current),
              [item.position, displayEmployment(item.employmentType ?? "")].filter(Boolean).join(" / "),
            ])}
          />
          <p className="mt-[0.35em] mb-[0.65em] text-[0.88em]">経験社数 {content.experience.length}社</p>
          <div className="space-y-[0.65em]">
            {content.experience.map((item) => (
              <article key={item.id} className="break-inside-avoid overflow-hidden border border-neutral-300">
                <h3 className="border-b border-neutral-300 bg-neutral-100 px-[0.45em] py-[0.28em] text-[0.95em] font-semibold">
                  {item.company}
                </h3>
                <dl>
                  <InfoRow label="期間" value={periodLabel(item.startDate, item.endDate, item.current)} />
                  <InfoRow label="雇用形態" value={displayEmployment(item.employmentType ?? "")} />
                  <InfoRow label="職種" value={item.position} />
                  <InfoRow label="勤務地" value={item.location} />
                  <InfoRow label="概要" value={item.description} />
                </dl>
                {item.achievements.filter(Boolean).length > 0 ? (
                  <div className="grid grid-cols-[6.2em_minmax(0,1fr)] border-t border-neutral-300 text-[0.92em]">
                    <div className="bg-neutral-100 px-[0.45em] py-[0.28em] font-medium">業務内容</div>
                    <ul className="list-disc space-y-[0.08em] px-[0.5em] py-[0.28em] pl-[1.35em]">
                      {item.achievements.filter(Boolean).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Rail>
      ) : null}

      {visible(sections, "skills") && content.skills.length > 0 ? (
        <Rail label="スキル" ats={ats}>
          <p className="mb-[0.35em]">{content.skills.map((skill) => skill.name).join("  ")}</p>
          <p className="mb-[0.15em] text-[0.92em] font-semibold">アピールポイント</p>
          <p>
            {content.skills
              .filter((skill) => skill.level === "advanced" || skill.level === "expert")
              .map((skill) => skill.name)
              .join("  ") || content.skills.slice(0, 6).map((skill) => skill.name).join("  ")}
          </p>
        </Rail>
      ) : null}

      {visible(sections, "projects") && content.projects.length > 0 ? (
        <Rail label="プロジェクト" ats={ats} keepTogether={false}>
          <ProjectsBody content={content} />
        </Rail>
      ) : null}

      {visible(sections, "education") && content.education.length > 0 ? (
        <Rail label="学歴" ats={ats} keepTogether={false}>
          <DataTable
            headers={["入学年月", "卒業年月", "学校名・学部・専攻", "備考"]}
            rows={content.education.map((item) => [
              jpYearMonth(item.startDate),
              jpYearMonth(item.endDate),
              [item.school, [item.degree, item.field].filter(Boolean).join(" ")].filter(Boolean).join(" / "),
              item.endDate ? "卒業・修了" : "在学中",
            ])}
          />
          {content.education.some((item) => item.description.trim()) ? (
            <div className="mt-[0.65em] space-y-[0.65em]">
              {content.education.map((item) => (
                <article key={item.id} className="break-inside-avoid overflow-hidden border border-neutral-300">
                  <h3 className="border-b border-neutral-300 bg-neutral-100 px-[0.45em] py-[0.28em] text-[0.95em] font-semibold">
                    {item.school}
                  </h3>
                  <dl>
                    <InfoRow label="期間" value={periodLabel(item.startDate, item.endDate)} />
                    <InfoRow label="専攻" value={[item.degree, item.field].filter(Boolean).join(" / ")} />
                    <InfoRow label="備考" value={item.endDate ? "卒業・修了" : "在学中"} />
                    <InfoRow label="詳細" value={item.description} />
                  </dl>
                </article>
              ))}
            </div>
          ) : null}
        </Rail>
      ) : null}

      {(visible(sections, "certifications") && content.certifications.length > 0) ||
      (visible(sections, "languages") && content.languages.length > 0) ? (
        <Rail label="資格・語学" ats={ats}>
          {visible(sections, "certifications") && content.certifications.length > 0 ? (
            <div className={visible(sections, "languages") && content.languages.length > 0 ? "mb-[0.55em]" : undefined}>
              <p className="mb-[0.2em] text-[0.92em] font-semibold">資格</p>
              <ul className="space-y-[0.12em]">
                {content.certifications.map((item) => (
                  <li key={item.id}>
                    {item.name}
                    {item.issuer ? ` / ${item.issuer}` : ""}
                    {item.date ? `（${jpYearMonth(item.date)}）` : ""}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {visible(sections, "languages") && content.languages.length > 0 ? (
            <div>
              <p className="mb-[0.2em] text-[0.92em] font-semibold">語学</p>
              <ul className="space-y-[0.12em]">
                {content.languages.map((item) => (
                  <li key={item.id}>
                    {item.name}（{LANGUAGE_LABELS[item.proficiency]}
                    {item.detail ? ` / ${item.detail}` : ""}）
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Rail>
      ) : null}

      {visible(sections, "awards") && content.awards.length > 0 ? (
        <section className="break-inside-avoid">
          <BlockHeading>受賞歴</BlockHeading>
          <ul className="space-y-[0.2em]">
            {content.awards.map((item) => (
              <li key={item.id}>
                {item.name}
                {item.organization ? ` / ${item.organization}` : ""}
                {item.date ? `（${jpYearMonth(item.date)}）` : ""}
                {item.description ? ` — ${item.description}` : ""}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
