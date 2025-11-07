import { RiInstagramFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

const Footer = () => {
  return (
    <div className="px-4 sm:px-6 md:px-[80px] py-8 md:py-[40px] flex flex-col md:flex-row md:justify-center md:items-start items-center text-center md:text-left gap-12 md:gap-24 bg-[#F9F0E3]">
      
      <div>
        <h3 className="text-xl sm:text-2xl font-medium pb-4">INFO</h3>
        <div className="cursor-pointer flex flex-col gap-2">
          <p className="hover:underline">Formats</p>
          <p className="hover:underline">Compression</p>
          <p className="hover:underline">Pricing</p>
          <p className="hover:underline">FAQ</p>
          <p className="hover:underline">Status</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl sm:text-2xl font-medium pb-4">RESOURCES</h3>
        <div className="cursor-pointer flex flex-col gap-2">
          <p className="hover:underline">Developer API</p>
          <p className="hover:underline">Tools</p>
          <p className="hover:underline">Blog</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl sm:text-2xl font-medium pb-4">COMPANY</h3>
        <div className="cursor-pointer flex flex-col gap-2">
          <p className="hover:underline">About Us</p>
          <p className="hover:underline">Sustainability</p>
          <p className="hover:underline">Terms of Service</p>
          <p className="hover:underline">Privacy</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl sm:text-2xl font-medium pb-4">FOLLOW US</h3>
        <div className="flex justify-center md:justify-start gap-2 text-2xl">
          <RiInstagramFill className="text-purple-800 hover:scale-125 transition-transform duration-300 cursor-pointer"/>
          <FaFacebook className="text-blue-600 hover:scale-125 transition-transform duration-300 cursor-pointer" />
          <IoLogoWhatsapp className="text-green-500 hover:scale-125 transition-transform duration-300 cursor-pointer" />
        </div>
      </div>

    </div>
  )
}

export default Footer;
