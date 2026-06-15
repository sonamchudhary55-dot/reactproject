import bgImage from "../assets/img8.png";
import logo from "../assets/logo.png";
import icon1 from "../assets/img10.png";
import icon2 from "../assets/img12.png";
import icon3 from "../assets/img13.png";



const Footer = () => {
  return (
    <footer className=" p-6">
      <section
        className="relative py-25 h-[100] mx-auto max-w-100xl px-3 rounded-sm overflow-hidden"
             style={{
               backgroundImage: `url(${bgImage})`,
               backgroundSize: "cover",
               backgroundPosition: "center",
               backgroundRepeat: "no-repeat",
       
               
             }}
      />
      
      
         <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
               <div className="text-lg font-semibold tracking-wide">
                 <img src={logo} alt="Logo" className="h-8 w-auto" />
               </div>

         <nav className="hidden gap-8 text-sm text-white md:flex">
          <a href="#" className="hover:text-white">Feature</a>
          <a href="#" className="hover:text-white">Solutions</a>
          <a href="#" className="hover:text-white">Pricing & Plans</a>
        </nav>

        <div className="flex gap-6 text-sm text-white/90">
       < img src={icon1} alt="Icon 1" className="h-6 w-6 object-contain" />
        <img src={icon2} alt="Icon 2" className="h-6 w-6 object-contain" />
        <img src={icon3} alt="Icon 3" className="h-6 w-6 object-contain" />
       
        
         
        </div>
        
        </div>
      
    </footer>
  );
};

export default Footer;