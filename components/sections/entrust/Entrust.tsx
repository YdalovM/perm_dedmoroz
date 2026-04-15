import { GoldFadeDivider } from '@/components/ui'
import EntrustCard from './ui/EntrustCard'

export default function Entrust() {
  return (
    <>
      <GoldFadeDivider />
      <section className="py-24 flex items-center justify-center section-atmosphere section-atmosphere-ember">
        <div className="relative z-[1] w-full max-w-3xl mx-auto px-6 flex flex-col gap-8">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-gold dl-text-neon-gold">
            Почему мы
          </p>
          <h2 className="text-center font-serif text-4xl font-semibold text-stone-900 mb-12">
            Доверьте праздник профессионалам
          </h2>
          <div className="flex gap-6 mb-12">
            <EntrustCard />
            <EntrustCard />
            <EntrustCard />
            <EntrustCard />
          </div>
        </div>
      </section>
    </>
  )
}
