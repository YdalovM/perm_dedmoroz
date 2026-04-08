import Divider from '@/components/ui/Divider/Divider'
import EnstrustCard from './ui/EnstrustCard'

export default function Enstrust() {
  return (
    <>
      <Divider />
      <section className="py-24 flex items-center justify-center">
        <div className="w-full max-w-3xl mx-auto px-6 flex flex-col gap-8">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-gold">
            Почему мы
          </p>
          <h2 className="text-center font-serif text-4xl font-semibold text-stone-900 mb-12">
            Доверьте праздник профессионалам
          </h2>
          <div className="flex gap-6 mb-12">
            <EnstrustCard />
            <EnstrustCard />
            <EnstrustCard />
            <EnstrustCard />
          </div>
        </div>
      </section>
    </>
  )
}
