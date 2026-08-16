import { Diamond, MessageCircle, ShieldCheck, Truck } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { translate } from '@/lib/translations'
import SectionHeading from '@/sections/SectionHeading'

/** Avantages BHY PHONE+ — 4 points tech, sans mode pudique ni retours */
const ITEMS = [
  {
    icon: Diamond,
    fr: 'Qualité excellente', en: 'Excellent quality', ar: 'جودة ممتازة',
    frd: 'Produits sélectionnés avec soin.', end: 'Carefully selected products.', ard: 'قطع مختارة بعناية.',
  },
  {
    icon: Truck,
    fr: 'Livraison rapide', en: 'Fast delivery', ar: 'توصيل سريع',
    frd: 'Expédition 24 à 48 heures.', end: 'Ships within 24 to 48 hours.', ard: 'الشحن خلال 24 إلى 48 ساعة.',
  },
  {
    icon: ShieldCheck,
    fr: 'Commande protégée', en: 'Protected order', ar: 'طلب محمي',
    frd: 'Paiement sécurisé à la réception.', end: 'Secure payment on delivery.', ard: 'دفع آمن عند الاستلام.',
  },
  {
    icon: MessageCircle,
    fr: 'Service client', en: 'Customer service', ar: 'خدمة العملاء',
    frd: 'Assistance via WhatsApp.', end: 'Support via WhatsApp.', ard: 'مساعدة عبر واتساب.',
  },
]

export default function Advantages() {
  const { lang } = useLanguage()
  return (
    <section className="bg-muted/40 py-14">
      <SectionHeading
        title={translate({ fr: 'Pourquoi BHY PHONE+ ?', en: 'Why BHY PHONE+?', ar: 'لماذا BHY PHONE+؟' }, lang)}
      />
      <div className="container grid grid-cols-2 gap-8 md:grid-cols-4">
        {ITEMS.map((it) => (
          <div key={it.fr} className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <it.icon className="h-6 w-6 text-primary" aria-hidden />
            </div>
            <p className="mt-3 font-semibold">{translate({ fr: it.fr, en: it.en, ar: it.ar }, lang)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {translate({ fr: it.frd, en: it.end, ar: it.ard }, lang)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}