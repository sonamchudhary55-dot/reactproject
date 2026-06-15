const statsData = [
  { number: "32K+", label: "Users" },
  { number: "2.3k+", label: "Subscribers" },
  { number: "198+", label: "Countries" },
  { number: "76%", label: "Profit" },
];

function Stats() {
  return (
    <section className="border-y border-white/10 bg-[#111]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 text-center md:grid-cols-4">
        {statsData.map((item, index) => (
          <div key={index}>
            <h3 className="text-2xl font-bold md:text-3xl">{item.number}</h3>
            <p className="mt-1 text-sm text-white">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;