import Link from "next/link";
import { Lockup } from "@/components/site/lockup";
import { SITE_NAME } from "@/lib/site";

/** Dados legais do estúdio — iguais aos da verificação da empresa na Meta. */
export const RAZAO_SOCIAL = "66.893.023 HARONE MAGALHAES DANTAS";
export const CNPJ = "66.893.023/0001-80";
export const NOME_FANTASIA = "HM Estúdio de Tecnologia";
export const ULTIMA_ATUALIZACAO = "20 de dezembro de 2026";

/**
 * Casca das páginas legais (/privacidade, /termos).
 *
 * Não usa o Header/Footer da home de propósito: os links deles são âncoras
 * (#capacidades, #faq…) tratadas pelo AnchorLink com preventDefault — fora da
 * home essas seções não existem e o clique não faria nada. Aqui é texto
 * estático renderizado no servidor (o robô da Meta precisa ler no HTML).
 */
export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-studio flex h-16 items-center justify-between">
          <Link href="/" className="rounded-[4px]" title="Voltar ao site">
            <Lockup compact />
          </Link>
          <Link href="/" className="link-line text-[14px] text-ink-soft hover:text-ink">
            ← Voltar ao site
          </Link>
        </div>
      </header>

      <main className="container-studio py-14 md:py-20">
        <article className="legal-prose mx-auto max-w-[72ch] text-[16px] leading-relaxed text-ink">
          <p className="eyebrow mb-4">{NOME_FANTASIA}</p>
          <h1 className="mb-3 text-[32px] font-semibold leading-tight tracking-tight md:text-[40px]">
            {title}
          </h1>
          <p className="mb-10 text-[14px] text-ink-soft">
            Última atualização: {ULTIMA_ATUALIZACAO}
          </p>
          {children}
        </article>
      </main>

      <footer className="border-t border-line">
        <div className="container-studio flex flex-col gap-3 py-8 text-[13px] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME} · {RAZAO_SOCIAL} · CNPJ {CNPJ}
          </p>
          <nav aria-label="Páginas legais" className="flex gap-5">
            <Link href="/privacidade" className="link-line hover:text-ink">
              Privacidade
            </Link>
            <Link href="/termos" className="link-line hover:text-ink">
              Termos de uso
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
