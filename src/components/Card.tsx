type Props = {
  children: React.ReactNode;
  className?: string;
  tone?: "cream" | "mint" | "pink" | "lavender" | "white";
};

const tones: Record<NonNullable<Props["tone"]>, string> = {
  cream: "from-macaron-cream/90 to-white",
  mint: "from-macaron-mint/80 to-white",
  pink: "from-macaron-pink/80 to-white",
  lavender: "from-macaron-lavender/70 to-white",
  white: "from-white to-white",
};

export function Card({ children, className = "", tone = "white" }: Props) {
  return (
    <div
      className={`rounded-3xl border border-white/90 bg-gradient-to-br ${tones[tone]} p-4 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}
