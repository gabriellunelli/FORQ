const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5547991429563'
const whatsappNumber = rawNumber.replace(/\D/g, '')

const defaultMessage =
  'Oi, Gabriel! Vi o site da FORQ e quero conversar sobre um projeto.'

export const whatsappHref = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`
  : `https://wa.me/?text=${encodeURIComponent(defaultMessage)}`

export const whatsappLabel = 'Chamar no WhatsApp'
