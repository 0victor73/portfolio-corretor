import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pt-32 md:px-10">
      <p className="text-[0.75rem] uppercase tracking-[0.22em] text-champagne">Erro 404</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,10vw,9rem)] font-light leading-[0.9]">
        Este endereço <span className="italic text-champagne">não existe.</span>
      </h1>
      <p className="mt-6 max-w-md text-mute">Talvez o imóvel já tenha encontrado um novo dono. Veja o que está disponível agora.</p>
      <div className="mt-10">
        <ButtonLink href="/imoveis">Ver imóveis</ButtonLink>
      </div>
    </section>
  );
}
