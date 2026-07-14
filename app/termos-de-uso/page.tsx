import type { Metadata } from 'next'
import PolicyPage from '@/components/PolicyPage'

export const metadata: Metadata = {
  title: 'Termos de Uso | FORQ',
  description: 'Termos simples para contratação de sites e landing pages com a FORQ.',
}

const sections = [
  {
    title: '1. O que é a FORQ',
    paragraphs: [
      'A FORQ é um projeto independente criado por Gabriel Lunelli para oferecer criação de sites, landing pages e páginas simples para pequenos negócios, profissionais e projetos em fase inicial.',
      'A FORQ não se apresenta como agência grande, empresa milionária ou estrutura empresarial complexa. O atendimento é direto e o escopo de cada trabalho deve ser combinado antes do início.',
    ],
  },
  {
    title: '2. Como a contratação funciona',
    paragraphs: [
      'Cada projeto começa com uma conversa para entender objetivo, páginas necessárias, referências, prazo, materiais disponíveis e orçamento.',
      'O trabalho só começa após aprovação do escopo e confirmação do pagamento combinado. Os detalhes da contratação serão alinhados previamente antes do início do projeto.',
    ],
  },
  {
    title: '3. O que pode estar incluído',
    items: [
      'Criação de landing page, site institucional ou página de apresentação.',
      'Organização de textos, seções e chamadas para contato.',
      'Design responsivo para celular e desktop.',
      'Integrações simples, como WhatsApp, formulário, e-mail ou links externos.',
      'Publicação básica quando domínio, hospedagem e acessos forem fornecidos pelo cliente.',
    ],
  },
  {
    title: '4. Responsabilidades do cliente',
    items: [
      'Enviar informações corretas sobre o negócio, serviços, preços, imagens, logotipo e dados de contato.',
      'Garantir que os materiais enviados podem ser usados no site.',
      'Responder pedidos de aprovação ou revisão dentro de um prazo razoável.',
      'Contratar e manter serviços externos quando necessários, como domínio, hospedagem, e-mail, WhatsApp, ferramentas de pagamento ou plataformas de terceiros.',
    ],
  },
  {
    title: '5. Revisões e mudanças de escopo',
    paragraphs: [
      'As revisões incluídas dependem do plano ou acordo feito antes do início. Ajustes pequenos fazem parte do processo, mas novas páginas, mudanças grandes de direção, novas integrações ou alterações fora do combinado podem gerar prazo e valor adicionais.',
    ],
  },
  {
    title: '6. Resultados',
    paragraphs: [
      'A FORQ cria sites com foco em clareza, boa aparência, responsividade e facilidade de contato. Mesmo assim, nenhum resultado comercial é garantido.',
      'Vendas, leads e faturamento dependem de fatores como oferta, preço, tráfego, atendimento, reputação, localização, mercado e operação do cliente.',
    ],
  },
  {
    title: '7. Uso do trabalho no portfólio',
    paragraphs: [
      'A FORQ pode mostrar o projeto no portfólio, redes sociais ou materiais de apresentação, a menos que o cliente peça sigilo antes do início ou exista algum acordo específico sobre isso.',
    ],
  },
  {
    title: '8. Atualizações destes termos',
    paragraphs: [
      'Estes termos podem ser atualizados conforme a FORQ evoluir. A versão válida será sempre a publicada nesta página.',
    ],
  },
]

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Termos de Uso"
      description="Um resumo direto de como funcionam escopo, prazo, revisões e responsabilidades em projetos feitos pela FORQ."
      updatedAt="8 de junho de 2026"
      sections={sections}
    />
  )
}
