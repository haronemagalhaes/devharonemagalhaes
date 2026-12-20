import Link from "next/link";
import type { Metadata } from "next";
import {
  CNPJ,
  LegalPage,
  NOME_FANTASIA,
  RAZAO_SOCIAL,
} from "@/components/site/legal-page";
import { EMAIL, SITE_URL } from "@/lib/site";

const TITLE = "Termos de Uso";

export const metadata: Metadata = {
  title: `${TITLE} — ${NOME_FANTASIA}`,
  description: `Condições de uso do site, dos sistemas e da integração com o WhatsApp Business do ${NOME_FANTASIA}.`,
  alternates: { canonical: "/termos" },
  openGraph: { url: `${SITE_URL}/termos`, title: `${TITLE} — ${NOME_FANTASIA}` },
};

export default function TermosPage() {
  return (
    <LegalPage title={TITLE}>
      <h2>1. Quem presta o serviço</h2>
      <p>
        Estes termos regem o uso do site <strong>haronedev.com.br</strong>, dos sistemas
        desenvolvidos e operados pelo <strong>{NOME_FANTASIA}</strong>{" "}e do aplicativo
        &ldquo;{NOME_FANTASIA}&rdquo; na Plataforma do WhatsApp Business da Meta. O serviço é
        prestado por <strong>{RAZAO_SOCIAL}</strong>, CNPJ {CNPJ}, Aracaju/SE, Brasil. Ao usar o
        serviço você concorda com estes termos e com a{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>

      <h2>2. O que oferecemos</h2>
      <p>
        Desenvolvimento e operação de sites, sistemas de gestão e atendimento, automações e a
        conexão da conta do WhatsApp Business de empresas clientes aos sistemas que construímos
        para elas, para receber mensagens, registrar atendimentos e enviar confirmações e avisos.
        Escopo, prazos e valores de cada projeto ficam no contrato ou na proposta aceita.
      </p>

      <h2>3. Conexão com o WhatsApp Business</h2>
      <ul>
        <li>
          A empresa cliente conecta a conta dela por meio do fluxo oficial da Meta e autoriza
          nosso aplicativo a enviar e receber mensagens em nome dela. A autorização pode ser
          retirada a qualquer momento nas configurações da conta na Meta ou pedindo a nós.
        </li>
        <li>
          O cliente continua dono da conta, do número e das conversas, e responde pelo conteúdo
          que envia, por ter autorização (opt-in) das pessoas com quem fala e por seguir a
          Política Comercial e os Termos do WhatsApp Business.
        </li>
        <li>
          Mensagens iniciadas pela empresa fora da janela de atendimento de 24 horas usam modelos
          aprovados pela Meta e podem ter custo cobrado pela Meta, conforme a tabela dela.
        </li>
        <li>
          Não usamos a integração para enviar spam, mensagens em massa sem autorização ou
          conteúdo proibido pelas políticas da Meta, e podemos suspender o envio se identificarmos
          esse tipo de uso.
        </li>
      </ul>

      <h2>4. Responsabilidades de quem usa</h2>
      <ul>
        <li>informar dados verdadeiros e manter suas credenciais em sigilo;</li>
        <li>não tentar invadir, sobrecarregar ou burlar limites dos sistemas;</li>
        <li>não usar os sistemas para fins ilegais ou para enganar outras pessoas.</li>
      </ul>

      <h2>5. Disponibilidade</h2>
      <p>
        Trabalhamos para manter os sistemas no ar, mas eles dependem de serviços de terceiros
        (como a Meta) e podem ter interrupções para manutenção ou por
        falhas desses serviços. Avisamos os clientes sempre que possível.
      </p>

      <h2>6. Propriedade intelectual</h2>
      <p>
        Marcas, textos e o código dos nossos sistemas pertencem ao {NOME_FANTASIA} ou aos seus
        licenciantes, salvo o que o contrato com o cliente transferir expressamente. Os dados e
        conteúdos do cliente continuam sendo do cliente.
      </p>

      <h2>7. Limitação de responsabilidade</h2>
      <p>
        Não respondemos por bloqueios, restrições ou mudanças de regras feitos pela Meta, por
        conteúdo enviado pelos clientes ou por danos indiretos. Nossa responsabilidade se limita,
        no máximo, ao valor pago pelo cliente nos 12 meses anteriores ao fato, exceto quando a lei
        determinar outra coisa.
      </p>

      <h2>8. Encerramento</h2>
      <p>
        O cliente pode desconectar o WhatsApp e encerrar o serviço a qualquer momento, conforme o
        contrato. Podemos suspender o acesso em caso de violação destes termos ou das políticas da
        Meta. Após o encerramento, os dados são tratados como descrito na Política de
        Privacidade.
      </p>

      <h2>9. Mudanças nestes termos</h2>
      <p>
        Podemos atualizar estes termos. A data da última atualização fica no topo da página.
      </p>

      <h2>10. Lei e foro</h2>
      <p>
        Vale a lei brasileira. Fica eleito o foro da comarca de Aracaju/SE, ressalvados os
        direitos do consumidor de usar o foro do seu domicílio.
      </p>

      <h2>11. Contato</h2>
      <p>
        Dúvidas sobre estes termos: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
