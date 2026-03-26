import FadeIn from "../ui/FadeIn";

export default function Story() {
  return (
    <section
      id="story"
      className="my-25 mx-auto pt-10 px-5 max-w-3xl bg-accent/10 rounded-xl text-justify shadow-xl shadow-accent/20"
    >
      <div className="border-l-2 border-gray-700 pl-6"></div>
      <FadeIn delay={0}>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          Perjalanan saya dimulai di SMAN 1 Katapang, dan berlanjut ke Institut
          Teknologi Garut.
        </p>
      </FadeIn>

      <FadeIn delay={500}>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          Saya mulai mengenar coding sejak SMA, namun perjalanan sebenarnya
          dimulai saat pandemi, ketika saya belajar HTML dan CSS secara mandiri.
        </p>
      </FadeIn>

      <FadeIn delay={1000}>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          Saat orang lain belajar dengan laptop, saya menulis kode di buku,
          mencoba memahami setiap bari tanpa benar-benar bisa langsung
          mencobanya.
        </p>
      </FadeIn>

      <FadeIn delay={1500}>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          Selama pandemi, saya belajar secara mandiri dari rumah sambil bekerja
          sebagai penjahit untuk menabung, agar dapat membeli laptop dan terus
          mengejar mimpi saya di dunia teknologi.
        </p>
      </FadeIn>
    </section>
  );
}
