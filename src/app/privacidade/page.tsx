import type { Metadata } from "next";
import {
  CNPJ,
  LegalPage,
  NOME_FANTASIA,
  RAZAO_SOCIAL,
} from "@/components/site/legal-page";
import { EMAIL, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

const TITLE = "Política de Privacidade";

export const metadata: Metadata = {
  title: `${TITLE} — ${NOME_FANTASIA}`,
  description: `Como o ${NOME_FANTASIA} trata dados pessoais no site, nos sistemas que desenvolve e na integração com o WhatsApp Business.`,
  alternates: { canonical: "/privacidade" },
  openGraph: { url: `${SITE_URL}/privacidade`, title: `${TITLE} — ${NOME_FANTASIA}` },
};

const WHATSAPP_FMT = "+55 79 98116-4388";

export default function PrivacidadePage() {
  return (
    <LegalPage title={TITLE}>
      <h2>1. Quem somos</h2>
      <p>
        Esta política vale para o site <strong>haronedev.com.br</strong>, para os sistemas
        desenvolvidos e operados pelo <strong>{NOME_FANTASIA}</strong>{" "}e para o aplicativo
        &ldquo;{NOME_FANTASIA}&rdquo; na Plataforma do WhatsApp Business da Meta.
      </p>
      <p>
        Responsável: <strong>{RAZAO_SOCIAL}</strong>, CNPJ {CNPJ}, com sede em Aracaju/SE, Brasil
        (&ldquo;nós&rdquo;). Contato e encarregado de dados (LGPD):{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>2. Em que papel tratamos os dados</h2>
      <ul>
        <li>
          <strong>No nosso site</strong>{" "}somos o <em>controlador</em>{" "}dos dados de quem nos visita
          ou nos procura pelo formulário de contato.
        </li>
        <li>
          <strong>Nos sistemas e na integração com o WhatsApp</strong>{" "}que operamos para empresas
          clientes (por exemplo, uma empresa de serviços que atende o público pelo WhatsApp), o
          cliente é o <em>controlador</em>{" "}e nós somos o <em>operador</em>: tratamos os dados
          apenas para prestar o serviço contratado e segundo as instruções do cliente. Pedidos
          sobre esses dados podem ser feitos ao cliente ou a nós, e nós os encaminhamos.
        </li>
      </ul>

      <h2>3. Quais dados tratamos</h2>
      <p>
        <strong>Site:</strong>{" "}nome, e-mail, telefone e a mensagem que você escreve no formulário;
        dados técnicos de navegação agregados (páginas vistas, tipo de dispositivo, país), sem
        cookies de publicidade.
      </p>
      <p>
        <strong>Integração com o WhatsApp Business</strong>{" "}(quando uma empresa cliente conecta a
        conta dela ao nosso aplicativo):
      </p>
      <ul>
        <li>número de telefone e nome de perfil do WhatsApp de quem conversa com a empresa;</li>
        <li>conteúdo das mensagens trocadas com a empresa, incluindo fotos e arquivos enviados;</li>
        <li>status de envio, entrega e leitura das mensagens;</li>
        <li>
          dados da conta do WhatsApp Business do cliente (identificadores da conta e do número,
          nome de exibição, modelos de mensagem).
        </li>
      </ul>
      <p>
        <strong>Sistemas de atendimento</strong>{" "}(por exemplo, abertura de chamados ou
        agendamentos): os dados que a própria pessoa informa no formulário, como nome, telefone,
        endereço do serviço, descrição e foto do problema, e o histórico do atendimento.
      </p>

      <h2>4. Para que usamos</h2>
      <ul>
        <li>responder contatos e enviar propostas (site);</li>
        <li>
          receber e enviar mensagens do WhatsApp em nome da empresa cliente: confirmações,
          número de protocolo, avisos de andamento e respostas ao atendimento;
        </li>
        <li>registrar e acompanhar os atendimentos no sistema do cliente;</li>
        <li>segurança, prevenção de abuso e cumprimento de obrigações legais.</li>
      </ul>
      <p>
        Não vendemos dados pessoais e não usamos as conversas do WhatsApp para publicidade nem
        para qualquer finalidade diferente do atendimento prestado pela empresa cliente.
      </p>

      <h2>5. Bases legais (LGPD)</h2>
      <p>
        Tratamos dados com base na execução de contrato ou de procedimentos preliminares (art.
        7º, V), no legítimo interesse para segurança e melhoria do serviço (art. 7º, IX), no
        cumprimento de obrigação legal (art. 7º, II) e, quando exigido, no consentimento (art.
        7º, I). Nos serviços que operamos para clientes, a base legal é definida pelo cliente,
        como controlador.
      </p>

      <h2>6. Com quem compartilhamos</h2>
      <p>
        Apenas com fornecedores necessários para o serviço funcionar, que tratam os dados em
        nosso nome:
      </p>
      <ul>
        <li>Meta Platforms (Plataforma do WhatsApp Business / Cloud API) — envio e recebimento das mensagens;</li>
        <li>fornecedores de infraestrutura que mantêm os sistemas funcionando, contratados com obrigação de sigilo e proteção de dados;</li>
        <li>FormSubmit — envio por e-mail das mensagens do formulário de contato do site.</li>
      </ul>
      <p>
        Também podemos compartilhar dados com autoridades quando a lei ou uma ordem judicial
        exigir.
      </p>

      <h2>7. Transferência internacional</h2>
      <p>
        Alguns desses fornecedores tratam dados fora do Brasil, principalmente nos Estados
        Unidos. Nesses casos a transferência ocorre para a execução do contrato e com
        fornecedores que adotam salvaguardas contratuais de proteção de dados, conforme o art. 33
        da LGPD.
      </p>

      <h2>8. Por quanto tempo guardamos</h2>
      <p>
        Pelo tempo necessário para a finalidade: contatos do site, por até 2 anos; dados dos
        sistemas e conversas de clientes, enquanto durar o contrato com a empresa cliente ou pelo
        prazo que ela definir. Depois disso os dados são apagados ou anonimizados, exceto quando a
        lei exigir que sejam mantidos.
      </p>

      <h2>9. Segurança</h2>
      <p>
        Usamos conexões criptografadas (HTTPS), controle de acesso por usuário, credenciais
        guardadas fora do código e limites contra uso abusivo. Nenhum sistema é totalmente imune a
        falhas; se houver um incidente relevante, avisaremos os afetados e a ANPD como a lei
        determina.
      </p>

      <h2>10. Seus direitos</h2>
      <p>
        Pela LGPD (art. 18) você pode pedir: confirmação de que tratamos seus dados, acesso,
        correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre com quem
        compartilhamos e revogação do consentimento. Basta escrever para{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Você também pode reclamar à Autoridade Nacional
        de Proteção de Dados (ANPD).
      </p>

      <h2 id="exclusao-de-dados">11. Como pedir a exclusão dos seus dados</h2>
      <ol>
        <li>
          Envie um e-mail para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>{" "}ou uma mensagem para o
          WhatsApp <a href={`https://wa.me/${WHATSAPP_NUMBER}`}>{WHATSAPP_FMT}</a>{" "}com o assunto
          &ldquo;Excluir meus dados&rdquo;.
        </li>
        <li>
          Informe o número de telefone (com DDD) ou o e-mail usado e, se souber, a empresa com
          quem você conversou.
        </li>
        <li>
          Confirmamos o pedido e concluímos a exclusão em até 15 dias, avisando você ao final.
          Dados que a lei obriga a guardar ficam bloqueados até o fim do prazo legal.
        </li>
      </ol>
      <p>
        Se a empresa cliente desconectar a conta do WhatsApp do nosso aplicativo, deixamos de
        receber novas mensagens dela imediatamente.
      </p>

      <h2>12. Crianças</h2>
      <p>
        Nossos serviços não são direcionados a menores de 18 anos e não coletamos dados de
        crianças de forma intencional.
      </p>

      <h2>13. Mudanças nesta política</h2>
      <p>
        Podemos atualizar esta política. A data da última atualização fica no topo da página.
        Mudanças importantes serão avisadas aos clientes.
      </p>
    </LegalPage>
  );
}
