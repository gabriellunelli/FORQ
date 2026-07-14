import type { Metadata } from 'next'
import PolicyPage from '@/components/PolicyPage'

export const metadata: Metadata = {
  title: 'Privacidade | FORQ',
  description: 'Como a FORQ lida com dados enviados por contato, orçamento e briefing.',
}

const sections = [
  {
    title: '1. Dados que posso receber',
    paragraphs: [
      'Quando você entra em contato, posso receber informações como nome, telefone, e-mail, nome do negócio, mensagem, briefing, referências, imagens e links necessários para entender ou executar o projeto.',
      'A FORQ não usa banner de cookies e não mantém rastreamento próprio ativo neste momento.',
    ],
  },
  {
    title: '2. Como esses dados são usados',
    items: [
      'Responder mensagens e pedidos de orçamento.',
      'Entender o projeto e montar uma proposta.',
      'Criar textos, páginas, formulários e dados de contato do site contratado.',
      'Prestar suporte ou fazer ajustes combinados.',
    ],
  },
  {
    title: '3. Compartilhamento',
    paragraphs: [
      'Se for necessário usar alguma ferramenta externa, como hospedagem, domínio, formulário, WhatsApp, e-mail ou plataforma de publicação, alguns dados podem passar por esses serviços.',
      'A FORQ não vende dados pessoais e não compartilha informações de briefing com terceiros fora do necessário para o projeto.',
    ],
  },
  {
    title: '4. Segurança e cuidado',
    paragraphs: [
      'Os dados recebidos são usados apenas para conversar sobre o projeto, executar o trabalho combinado e manter histórico básico de atendimento.',
      'Mesmo sendo um projeto independente, a intenção é tratar informações de clientes com cuidado, discrição e bom senso.',
    ],
  },
  {
    title: '5. Seus pedidos',
    paragraphs: [
      'Você pode pedir correção ou remoção de informações enviadas, quando isso for possível e não houver necessidade de manter registros para comprovar atendimento, pagamento ou entrega do projeto.',
    ],
  },
  {
    title: '6. Mudanças futuras',
    paragraphs: [
      'Se no futuro a FORQ usar analytics, pixel de anúncios, cookies ou outras ferramentas de medição, esta política deverá ser atualizada para explicar isso com clareza.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacidade"
      title="Política de Privacidade"
      description="Texto simples sobre os dados que você pode enviar ao pedir orçamento ou contratar um projeto."
      updatedAt="8 de junho de 2026"
      sections={sections}
    />
  )
}
