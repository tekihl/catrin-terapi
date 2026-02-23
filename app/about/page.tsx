import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-10 pt-0">
      <section className="flex flex-col gap-8 md:flex-row md:items-center min-h-full">
        <div className="relative w-full max-w-[400px] aspect-[3/4] rounded-lg overflow-hidden self-center">
          <Image
            src="/catrin-headshot.jpeg?v=20260218"
            alt="photo of catrin"
            fill
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="flex items-center max-w-200 text-left font-serif text-lg">
          <p>
            Conversational individual therapy, <br />
            Couples- and Relationship therapy, <br />
            Coaching and Crisis management, <br />
            Guided meditations and stress management visits at workplaces
          </p>
        </div>
      </section>
    </main>
  );
}
