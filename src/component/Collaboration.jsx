import icon1 from "../assets/img6.png";
import icon2 from "../assets/img7.png";

function Collaboration() {
  const items = [
    {
      title: "Enterprise",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
      title: "Everything you need",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
      title: "No-code",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 text-white">
      <div className="text-center">
        <p className="text-3xl font-bold md:text-4xl">Power Collaboration</p>
        <h2 className="py-3 text-sm text-white/70 leading-6">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          <br />
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
        </h2>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-[0.7fr_1.3fr]">
        <img
          src={icon1}
          alt="City view"
          className="h-64 w-full object-cover"
        />
        <img
          src={icon2}
          alt="Aerial city"
          className="h-64 w-full object-cover"
        />
      </div>

      <div className="mt-14 space-y-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="grid items-center gap-6 border-white py-6 md:grid-cols-[220px_1fr_60px]"
          >
            <h3 className="text-2xl font-bold">{item.title}</h3>

            <p className="text-sm leading-6 text-white">
              {item.desc}
            </p>

            <button className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105">
              →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collaboration;