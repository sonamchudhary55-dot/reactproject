import icon1 from "../assets/img1.png";
import icon2 from "../assets/img3.png";
import icon3 from "../assets/img4.png";

const cards = [
  {
    title: "Help Your Team Succeed",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: icon1,
  },
  {
    title: "Integrate With Top Work Tools",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: icon2,
  },
  {
    title: "Work Together With Your Best Team",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: icon3,
  },
];

function Advantages() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="text-3xl font-bold md:text-4xl">Rite Advantages</p>
        <h2 className="mt-2 text-sm text-white/70">
          You will get many benefits with us, some of which are below
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card, index) => (
          <div
            key={index}
            className="border border-white/10 bg-[#171414] p-6 transition hover:bg-[#211d1d]"
          >
            <img
              src={card.image}
              alt={card.title}
              className="mb-5 h-8 w-8 object-contain"
            />

            <h3 className="text-2xl font-semibold leading-snug">
              {card.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/50">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Advantages;