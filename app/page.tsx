import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-6 pt-0 gap-10">

      <div className="flex flex-row w-200 justify-center items-center gap-10 min-h-screen">

        <div className="relative w-full max-w-[400px] aspect-[3/4] overflow-hidden self-center">
          <Image
            src="/catrin-headshot.jpeg?v=20260218"
            alt="photo of catrin"
            fill
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="flex flex-col gap-10">
          <p className="text-left font-sans text-[12pt] font-normal">
            Conversational individual therapy, <br />
            Couples- and Relationship therapy, <br />
            Coaching and Crisis management, <br />
            Guided meditations and stress management visits at workplaces
          </p>
          <Link href='/about'>Mer om Catrin </Link>
        </div>
      </div>
      <div className="flex flex-col gap-20">
        <div className="flex flex-col w-200 justify-center items-left gap-10">
          <h3 className="font-bold"> Individuell samtalsterapi</h3>
          <p >
            Individuell samtalsterapi erbjuder en trygg och avskild plats där du får möjlighet att stanna upp och rikta uppmärksamheten inåt. Kanske befinner du dig i livets mitt och märker att det som tidigare fungerade inte längre räcker. Kanske är du van att prestera, ta ansvar och bära mycket – för andra och för dig själv. Eller så har du gått igenom en livskris eller bär på erfarenheter som fortfarande påverkar hur du mår och lever idag.
            I terapin står du i centrum. Med närvaro, respekt och varsamhet utforskar vi tillsammans det som känns svårt, det som skaver och det som längtar efter förändring. I din takt får du möjlighet att förstå dig själv på ett djupare plan, bearbeta det som varit och skapa nya, mer hållbara sätt att förhålla dig till dig själv och ditt liv. Terapi kan vara en väg mot ökad trygghet, klarhet och inre styrka – inte genom att pressa fram lösningar, utan genom att ge utrymme för läkning och verklig förändring.
            Efter vår första session om 60 minuter bestämmer vi regelbundenhet och mål med terapin.

          </p>

        </div>

        <div className="flex flex-col w-200 justify-center items-left gap-10">
          <h3 className="font-bold">Parterapi</h3>
          <p>
            Parterapi erbjuder en trygg plats när relationen inte längre känns självklar. Kanske befinner ni er i en kris, fastnar i återkommande konflikter eller upplever att närheten har bleknat. Kanske har tilliten skadats genom otrohet, eller så står ni i ett läge där en av er tvekar på om relationen kan eller vill fortsätta.
            I parterapin får bådas perspektiv ta plats, utan skuld eller anklagelser. Med stöd av en närvarande och opartisk terapeut skapar vi utrymme för ärliga samtal, ökad förståelse och ett djupare lyssnande – både på varandra och på det som händer inom er själva. Tillsammans utforskar vi relationens mönster, sår och längtan, i en takt som känns trygg för er.
            Parterapi handlar inte om att snabbt laga det som gått sönder, utan om att förstå vad som hänt och vad som behövs framåt. För vissa par innebär det att hitta tillbaka till varandra, för andra att kunna ta svåra beslut med större klarhet, respekt och omsorg. Oavsett riktning kan terapin bli en plats för läkning, tydlighet och ett mer medvetet sätt att mötas – mitt i det som är svårt.
            Efter vår första session om 90 minuter bestämmer vi oss för regelbundenhet av våra möten och hur ni arbetar och möter varandra mellan sessionerna.
          </p>

        </div>
      </div>
    </main>
  );
}
