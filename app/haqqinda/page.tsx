import Image from 'next/image';

export const metadata = {
  title: 'Haqqında',
  description: 'Layihə haqqında qısa məlumat',
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-xl border border-primary-800/40">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1516214104703-4b8b7a3a3f86?q=80&w=1600&auto=format&fit=crop"
            alt="Sakit kitabxana"
            fill
            priority
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/30 to-transparent" />
        </div>
        <div className="relative p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-primary-100">Haqqında</h1>
          <p className="mt-2 max-w-2xl text-primary-100/85">
            Bu layihə fəlsəfə, məna və gündəlik praktikaya dair qısa esseləri
            toplamaq və oxucuya aydın, yığcam mətnlər təqdim etmək məqsədi ilə
            yaradılıb.
          </p>
        </div>
      </section>

      <section className="prose prose-invert max-w-none">
        <h2>Yanaşma</h2>
        <p>
          Mətnlər praktik yönümlüdür: diqqəti necə yetişdirmək, azadlıq və forma
          arasında tarazlığı necə tapmaq, zamanın ritmini necə qurmaq kimi
          suallara cavab axtarır.
        </p>
        <h2>Mövzular</h2>
        <ul>
          <li>Etik seçimlər və məsuliyyət</li>
          <li>Diqqət mədəniyyəti və düşünmə vərdişləri</li>
          <li>Azadlıq və nizam-intizamın münasibəti</li>
          <li>Zaman, ritm və həyatın kompozisiyası</li>
        </ul>
        <h2>Əlaqə</h2>
        <p>
          Təklif və rəy üçün sosial keçidlərdən istifadə edin.
        </p>
      </section>
    </div>
  );
}
