import Card from "./Components/Card";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";

function App() {
  let galleryInfo = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661767845487-023f9d22bfc2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of Digital Marketing",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661320833698-48fe86d76631?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of SEO",
    },
    {
      img: "https://images.unsplash.com/photo-1623679659566-acae36c0226d?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of HR",
    },
    {
      img: "https://images.unsplash.com/photo-1590649681928-4b179f773bd5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of UI/UX",
    },
    {
      img: "https://images.unsplash.com/photo-1680187288404-8e303fe314f3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of Developer",
    },
    {
      img: "https://images.unsplash.com/photo-1560452895-7d709050768f?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of IT",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661338950940-e1befe8cc4e7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of Management",
    },
    {
      img: "https://images.unsplash.com/photo-1676275774289-6cc2e0a0203d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      team: "Team Of Statistics",
    },
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <div className="bg-[#EFAF07] px-4 sm:px-6 md:px-[80px] py-6 md:py-[40px]">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center md:text-left">
          Our Teams
        </h1>

        <div className="pt-8 sm:pt-12 flex flex-wrap gap-6 justify-center">
          {galleryInfo.map((i, id) => (
            <Card key={id} img={i.img} team={i.team} />
          ))}
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default App;
