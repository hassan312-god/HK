import { OrbitingCircles } from "@/components/magicui/orbiting-circles";

const rings = [
  { radius: 40, size: 28, reverse: false, icons: ["linux/FCC624", "nginx", "mysql"] },
  { radius: 88, size: 32, reverse: true, icons: ["supabase", "firebase", "react", "typescript"] },
];

export default function Orbit() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {rings.map((ring) =>
        ring.icons.map((icon, i) => (
          <OrbitingCircles
            key={icon}
            radius={ring.radius}
            iconSize={ring.size}
            reverse={ring.reverse}
            path={i === 0}
            startAngle={(360 / ring.icons.length) * i}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://cdn.simpleicons.org/${icon}`} alt={icon.split("/")[0]} className="h-full w-full" />
          </OrbitingCircles>
        ))
      )}
    </div>
  );
}
