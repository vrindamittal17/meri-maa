import { useState } from "react";

export default function MothersDayWebsite() {
  const [page, setPage] = useState("home");
  const [selectedMemory, setSelectedMemory] = useState<any>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [magicMode, setMagicMode] = useState(true);

  const memories = [
    {
      emoji: "🌸",
      title: "Childhood Memories",
      text: "Tiny moments that became forever happiness 💖",
      message:
        "Every childhood memory with you feels like the warmest hug in the world ✨",
        image: "/photo1.jpg",
    },
    {
      emoji: "🫂",
      title: "Warm Hugs",
      text: "Your hugs always make everything okay ✨",
      message:
        "Whenever life feels hard, your hugs make everything peaceful again 💕",
        image: "/photo2.jpg",
    },
    {
      emoji: "🌷",
      title: "Family Moments",
      text: "The happiest memories are always with you 💕",
      message:
        "The best moments of my life always begin with you 🌸",
         image: "/photo3.jpg",
    },
    {
      emoji: "🌈",
      title: "Beautiful Smiles",
      text: "Your smile lights up my whole world 💫",
      message:
        "Your smile is brighter than every star in my sky ✨",
          image: "/photo4.jpg",

    },
    {
      emoji: "🎀",
      title: "Cute Little Moments",
      text: "Small moments become forever memories 🌸",
      message:
        "Even the smallest moments with you feel magical 💖",
        image: "/photo5.jpg",
    },
    {
      emoji: "💌",
      title: "Forever Love",
      text: "No words can explain my love for you 💕",
      message:
        "You are the most precious part of my whole life ✨",
        image: "/photo6.jpg",
    },
  ];

  const letters = [
    {
      title: "Open When You’re Happy 🌸",
      msg: "Seeing you smile is one of the prettiest things in my whole life 💖",
    },
    {
      title: "Open When You Miss Me 💕",
      msg: "No matter how far we are, my heart will always stay close to yours ✨",
    },
    {
      title: "Open When You Feel Tired ☁️",
      msg: "Please rest and remember how loved you truly are 🌷",
    },
    {
      title: "Open When You Need A Smile 🌈",
      msg: "You deserve all the happiness and love in this world 💌",
    },
  ];
const timeline = [
  {
    title: "The day I first called you “Mom” 🤍",
    text: "That moment I didn’t fully understand love, but I felt it in your eyes when you looked at me with endless care.",
  },

  {
    title: "Your hands that always held me safe 🌸",
    text: "No matter how small or big my problems were, your hands always gave me strength and comfort without saying a word.",
  },

  {
    title: "Late-night care and gentle whispers 🌙",
    text: "When the world slept, you stayed awake just to make sure I was okay, covering me and checking on me quietly.",
  },

  {
    title: "Your smile that turns tears into laughter 😂",
    text: "Even on my worst days, your smile had the power to fix everything and make my sadness disappear.",
  },

  {
    title: "Home feels complete only beside you ✨",
    text: "No matter where I go, peace and belonging always come back to you, because you are my real home.",
  },

  {
    title: "My forever comfort, my strongest love 💖",
    text: "You are the reason I feel safe, strong, and loved every single day—my mother, my forever blessing.",
  },
];

  const reasons = [
    "You always understand me 🤍",
    "Your hugs heal everything 🌸",
    "You support me always ✨",
    "You are my best friend 💖",
    "Your smile makes my day 🌈",
    "You make every place feel safe 🌷",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-50 to-purple-100 overflow-hidden relative">

      {/* MUSIC */}
      {musicOn && (

         <audio autoPlay loop>
    <source src="/mumma-song.mp3" type="audio/mpeg" />
  </audio>
        
      )}

      {/* BUTTONS */}
      <button
        onClick={() => setMusicOn(!musicOn)}
        className="fixed top-5 right-5 z-50 px-5 py-3 bg-white/80 rounded-full shadow-xl text-pink-600 font-bold hover:scale-105 transition-all"
      >
        {musicOn ? "🎵 Music On" : "🔇 Music Off"}
      </button>

      <button
        onClick={() => setMagicMode(!magicMode)}
        className="fixed top-5 left-5 z-50 px-5 py-3 bg-pink-500 text-white rounded-full shadow-xl hover:scale-105 transition-all"
      >
        💖 Magic Mode
      </button>

      {/* MAGIC */}
      {magicMode && (
        <>
          <div className="absolute top-10 left-10 text-6xl animate-bounce">
            💖
          </div>

          <div className="absolute top-40 right-20 text-5xl animate-pulse">
            🌸
          </div>

          <div className="absolute bottom-20 left-20 text-5xl animate-bounce">
            ✨
          </div>

          <div className="absolute bottom-10 right-10 text-5xl animate-pulse">
            🦋
          </div>
        </>
      )}

      {/* HOME */}
      {page === "home" && (
        <section className="min-h-screen flex items-center justify-center px-6 text-center">

          <div className="bg-white/70 backdrop-blur-xl rounded-[50px] p-12 shadow-2xl max-w-5xl border border-white/50">

            <div className="text-8xl animate-bounce mb-8">
              💌
            </div>

            <h1 className="text-6xl md:text-8xl font-bold text-pink-600 mb-8">
              Happy Mother’s Day Mumma 💖
            </h1>

            <p className="text-2xl text-gray-700 leading-relaxed mb-12">
              A magical little world made specially for you ✨
            </p>

            <button
              onClick={() => setPage("intro")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              Step Into Your Magical Surprise ✨
            </button>
          </div>
        </section>
      )}

      {/* INTRO */}
      {page === "intro" && (
        <section className="min-h-screen flex items-center justify-center px-6 text-center">

          <div className="bg-white/70 backdrop-blur-xl rounded-[50px] p-12 shadow-2xl max-w-4xl">

            <div className="text-[120px] animate-bounce mb-8">
              🎀
            </div>

            <h2 className="text-6xl font-bold text-pink-600 mb-8">
              Welcome Mumma 💖
            </h2>

            <p className="text-2xl text-gray-700 leading-relaxed mb-12">
              This little website holds memories, flowers,
              hugs, letters, and endless love made specially for you 🌸
            </p>

            <button
              onClick={() => setPage("gallery")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              Walk Through Our Beautiful Moments 🌷
            </button>
          </div>
        </section>
      )}

      {/* GALLERY */}
      {page === "gallery" && (
        <section className="min-h-screen py-20 px-6">

          <h2 className="text-6xl font-bold text-center text-pink-600 mb-6">
            Our Precious Memories ✨
          </h2>

          <p className="text-center text-2xl text-gray-600 mb-16">
            Every memory with you feels magical 💕
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

            {memories.map((memory, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden hover:scale-105 transition-all duration-500"
              >

                <div className="h-72 bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 flex flex-col items-center justify-center">

                  <div className="text-8xl mb-5 animate-bounce">
                    {memory.emoji}
                  </div>

                <img
  src={memory.image}
  alt="memory"
  className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-2xl"
/>
                </div>

                <div className="p-8 text-center">

                  <h3 className="text-3xl font-bold text-pink-600 mb-4">
                    {memory.title}
                  </h3>

                  <p className="text-lg text-gray-700 mb-6">
                    {memory.text}
                  </p>

                  <button
                    onClick={() => {
                      setSelectedMemory(memory);
                      setPage("memory");
                    }}
                    className="px-6 py-3 bg-pink-500 text-white rounded-full hover:scale-110 transition-all shadow-xl"
                  >
                    Open This Memory 💖
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-20">
            <button
              onClick={() => setPage("letters")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              There’s More Love Ahead 💌
            </button>
          </div>
        </section>
      )}

      {/* MEMORY */}
      {page === "memory" && selectedMemory && (
  <section className="min-h-screen flex items-center justify-center px-6 py-20">

    <div className="bg-white/70 backdrop-blur-xl rounded-[50px] shadow-2xl p-12 max-w-4xl text-center">

      <div className="text-[120px] animate-bounce mb-8">
        {selectedMemory.emoji}
      </div>

      <h2 className="text-6xl font-bold text-pink-600 mb-10">
        {selectedMemory.title}
      </h2>

      {/* IMAGE SHOWS EXACT SAME PHOTO */}
      <div className="h-80 rounded-[40px] bg-pink-100 border-2 border-dashed border-pink-300 overflow-hidden mb-10">
        <img
          src={selectedMemory.image}
          alt="Memory"
          className="w-full h-full object-contain bg-pink-200/50"
        />
      </div>

      <p className="text-2xl text-gray-700 leading-relaxed mb-12">
        {selectedMemory.message}
      </p>

      <button
        onClick={() => setPage("gallery")}
        className="px-8 py-4 bg-pink-500 text-white rounded-full text-xl hover:scale-110 transition-all shadow-xl"
      >
        Back To Memories 🌸
      </button>

    </div>
  </section>
)}

      {/* LETTERS */}
      {page === "letters" && (
        <section className="min-h-screen py-20 px-6">

          <h2 className="text-6xl font-bold text-center text-pink-600 mb-6">
            Love Letters For Mumma 💌
          </h2>

          <p className="text-center text-2xl text-gray-600 mb-16">
            Hover the envelopes to open the letters ✨
          </p>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

            {letters.map((letter, index) => (
              <div
                key={index}
                className="group relative h-[420px] [perspective:2000px]"
              >

                <div className="relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                  <div className="absolute inset-0 [backface-visibility:hidden]">

                    <div className="w-full h-full bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 rounded-[40px] shadow-2xl border-4 border-pink-100 flex flex-col items-center justify-center">

                      <div className="text-[110px] animate-bounce">
                        💌
                      </div>

                      <h3 className="text-3xl font-bold text-pink-700 text-center px-6 mt-6">
                        {letter.title}
                      </h3>

                      <p className="mt-8 text-pink-600 text-lg font-semibold animate-pulse">
                        Hover To Open ✨
                      </p>
                    </div>
                  </div>

                  <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">

                    <div className="w-full h-full bg-white rounded-[40px] shadow-2xl border-[10px] border-pink-100 p-10 flex flex-col justify-center">

                      <div className="text-6xl mb-8 text-center">
                        ✉️
                      </div>

                      <h3 className="text-3xl font-bold text-pink-600 text-center mb-10">
                        {letter.title}
                      </h3>

                      <p className="text-2xl text-gray-700 leading-relaxed text-center italic">
                        {letter.msg}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-20">
            <button
              onClick={() => setPage("bouquet")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              Something Blooming Just For You 🌷
            </button>
          </div>
        </section>
      )}

      {/* BOUQUET */}
      {page === "bouquet" && (
        <section className="min-h-screen py-20 px-6 text-center">

          <h2 className="text-6xl font-bold text-pink-600 mb-8">
            A Bouquet Just For You 💐
          </h2>

          <div className="relative w-full max-w-4xl mx-auto h-[600px] flex items-center justify-center">

            <div className="absolute text-[140px] top-0 animate-bounce">
              🌸
            </div>

            <div className="absolute text-[120px] left-10 top-24">
              🌷
            </div>

            <div className="absolute text-[120px] right-10 top-24">
              🌹
            </div>

            <div className="absolute text-[100px] left-0 top-52">
              🌺
            </div>

            <div className="absolute text-[100px] right-0 top-52">
              🌻
            </div>

            <div className="absolute bottom-0 w-[300px] h-[250px] bg-gradient-to-b from-pink-100 to-pink-400 rounded-t-[160px] shadow-2xl"></div>

            <div className="absolute bottom-24 text-[90px] animate-pulse">
              🎀
            </div>
          </div>

          <button
            onClick={() => setPage("timeline")}
            className="mt-10 px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
          >
            Come See Our Beautiful Story 💕
          </button>
        </section>
      )}

      {/* TIMELINE */}
      {page === "timeline" && (
        <section className="min-h-screen py-20 px-6">
          <h2 className="text-6xl font-bold text-center text-pink-600 mb-20">
            Our Journey Together 📖
          </h2>

          <div className="max-w-5xl mx-auto space-y-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="bg-white/70 rounded-[40px] p-8 shadow-2xl hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
              >
                <h3 className="text-3xl font-bold text-pink-600 mb-8">
                  {item.title}
                </h3>

                <div className="relative rounded-[30px] border-2 border-dashed border-gray-400 bg-pink-100 p-10 min-h-[240px] flex items-center justify-center text-center overflow-hidden shadow-inner">
                  <p className="text-2xl md:text-[28px] text-gray-700 leading-relaxed font-medium px-6">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-20">
            <button
              onClick={() => setPage("reasons")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              My Heart Still Has More To Tell You ✨
            </button>
          </div>
        </section>
      )}
      {page === "reasons" && (
        <section className="min-h-screen py-20 px-6">

          <h2 className="text-6xl font-bold text-center text-pink-600 mb-20">
            Reasons Why I Love You 💖
          </h2>

          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-white/70 rounded-[40px] p-10 shadow-2xl hover:scale-105 transition-all"
              >

                <div className="text-6xl mb-6 text-center">
                  💌
                </div>

                <p className="text-2xl text-center text-pink-700 font-semibold">
                  {reason}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-20">
            <button
              onClick={() => setPage("final")}
              className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
            >
              One Last Surprise 💖
            </button>
          </div>
        </section>
      )}

      {/* FINAL */}
      {page === "final" && (
        <section className="min-h-screen flex items-center justify-center px-6 py-20">

          <div className="bg-white/70 backdrop-blur-xl rounded-[50px] shadow-2xl p-12 max-w-5xl">

            <div className="text-center">

              <div className="text-8xl animate-bounce mb-8">
                💌
              </div>

              <h2 className="text-6xl font-bold text-pink-600 mb-12">
                A Letter For My Mumma 💖
              </h2>
            </div>

            <div className="space-y-8 text-2xl text-gray-700 leading-relaxed">

              <p>Dear Mumma,</p>

              <p>
                Thank you for every hug,
                every prayer,
                every sacrifice,
                and every moment you stayed beside me 💕
              </p>

              <p>
                You are my comfort,
                my strength,
                and my safest place 🌸
              </p>

              <p>
                No matter how much I grow up,
                I will always remain your little child ✨
              </p>

              <p>
                I love you more than words can ever explain 💖
              </p>

              <p className="text-right text-pink-600 font-bold text-3xl pt-10">
                Happy Mother’s Day 🌷
                <br />
                Love You Forever ✨
              </p>
            </div>

            <div className="flex justify-center mt-14">
              <button
                onClick={() => setPage("home")}
                className="px-10 py-5 bg-pink-500 text-white rounded-full text-2xl hover:scale-110 transition-all shadow-2xl"
              >
                Relive This Beautiful Journey Again 💖
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}