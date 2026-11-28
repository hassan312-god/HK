import { IT_SKILLS, WEB_SKILLS } from "@/lib/constants";

export default function SkillsDonut() {
  const groups = [...WEB_SKILLS, ...IT_SKILLS];
  const sizes: number[] = groups.map((group) => group.skills.length);
  const total = sizes.reduce((a, b) => a + b, 0);
  const slices = sizes.map((size, i) => {
    const start = (sizes.slice(0, i).reduce((a, b) => a + b, 0) / total) * 100;
    return `hsl(var(--chart-${(i % 5) + 1})) ${start}% ${start + (size / total) * 100}%`;
  });

  return (
    <div className="flex justify-center pt-4">
      <div className="flex h-60 w-60 items-center justify-center rounded-full" style={{ background: `conic-gradient(${slices.join(",")})` }}>
        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white dark:bg-background">
          <span className="text-4xl font-bold">{total}</span>
          <span className="text-xs text-muted-foreground">compétences</span>
        </div>
      </div>
    </div>
  );
}
