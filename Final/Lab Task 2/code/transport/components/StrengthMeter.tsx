import { getStrength } from "../validate";

// Bar width and color
const barStyles = {
  weak: "h-2 w-1/3 rounded-full bg-red-500",
  medium: "h-2 w-2/3 rounded-full bg-yellow-400",
  strong: "h-2 w-full rounded-full bg-green-500",
};

// Text color and words
const textStyles = {
  weak: "mt-1 text-xs text-red-600",
  medium: "mt-1 text-xs text-yellow-600",
  strong: "mt-1 text-xs text-green-600",
};

const words = {
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
};

export default function StrengthMeter({ password }: { password: string }) {
  // Hide when empty
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className={barStyles[strength]} />
      </div>
      <p className={textStyles[strength]}>{words[strength]}</p>
    </div>
  );
}