import logo from "../assets/img2.png";


function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-2 md:py-16">
      <div className="flex flex-col justify-center bg-black p-8 md:p-10">
        <h1 className="max-w-md text-4xl font-bold leading-tight md:text-6xl">
          Manage Your
          <br />
          Big Project
        </h1>

        <p className="mt-4 max-w-sm text-sm text-white md:text-base">
       Lorem Ipsum is simply dummy text of the printing and
        typesetting industry. Lorem Ipsum has been the
        industry's standard 
        </p>

        <button className="mt-6 w-fit rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90">
          Get Started →
        </button>
      </div>

      <div className="text-lg font-semibold tracking-wide">
               <img src={logo} alt="Logo" className="h-100% w-100%" />
             </div>
    </section>
  );
}

export default Hero;


