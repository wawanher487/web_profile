import Image from "next/image";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-4"
    >
      <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
        Bukan tentang seberapa cepat kamu sampai,
        <br />
        tapi seberapa kuat kamu bertahan.
      </h1>
      <p className="text-gray-400 mb-8 max-w-xl">
        Saya Wawan Hermawan, seorang Fullstack Developer yang memulai perjalanan
        dari keterbatasan.
      </p>
      <div className="flex gap-4">
        <a
          href="#story"
          className="bg-accent text-black px-6 py-2 rounded hover:opacity-80 transition"
        >
          Explore My Story
        </a>
        <a
          href="#projects"
          className="border border-gray-600 px-6 py-2 rounded hover:border-accent hover:text-accent transition"
        >
          Lihat Project
        </a>
      </div>
    </section>
  );
}
