import NestedBoxes from "./NestedBoxes";

const Hero = () => {
  return (
    <div className="h-auto md:h-[500px]">
      <div className="px-4 sm:px-6 md:px-[80px] py-8 md:py-[100px] flex flex-col md:flex-row items-center md:items-start justify-between gap-10">   
        <div className="text-center md:text-left">
          <div className="w-full md:w-[600px] mb-6 sm:mb-7">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-snug sm:leading-tight md:leading-[1.2]">
              Smart Digital Agency For Your Business To Succeed
            </h1>
          </div>

          <button className="select-none font-medium bg-black text-white border-2 border-black rounded-3xl md:rounded-4xl px-6 sm:px-8 py-2 sm:py-3 cursor-pointer hover:bg-transparent hover:text-black transition-all duration-300">
            Get early access
          </button>
        </div>
        
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <NestedBoxes />
        </div>
      </div>
    </div>
  );
};

export default Hero;
