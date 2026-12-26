import { Mascote } from "./mascote";

/** Mascote + nome, na proporção do logo horizontal da prancha. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Mascote nome="logo" segue mini className="w-10" />
      <span className="font-display text-xl font-bold tracking-[0.01em] uppercase">Hydra Labs</span>
    </span>
  );
}
