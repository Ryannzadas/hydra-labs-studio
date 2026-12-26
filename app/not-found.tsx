import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { Mascote } from "@/components/mascote";

export const metadata: Metadata = { title: { absolute: "Hydra Labs" } };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-6 text-center">
      <Mascote nome="perdido" humor="pensando" segue className="w-44" />
      <h1 className="mt-10 font-display text-5xl font-bold text-balance">Essa página não está aqui</h1>
      <p className="mt-4 text-lg text-muted">O endereço pode ter mudado ou ter sido digitado errado.</p>
      <div className="mt-8">
        <ButtonLink href="/" data-reage="perdido:feliz">
          Voltar ao início
        </ButtonLink>
      </div>
    </main>
  );
}
