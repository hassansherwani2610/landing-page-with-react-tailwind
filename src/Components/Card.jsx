const Card = ({ img, team }) => {
  return (
    <div>
      <div className="w-[200px] sm:w-[220px] md:w-[260px] h-[240px] sm:h-[260px] md:h-[280px] border-2 border-black rounded-2xl relative overflow-hidden group cursor-pointer">

        <img
          className="object-cover w-full h-full rounded-2xl transition-transform duration-500 group-hover:scale-105"
          src={img}
          alt={team}
        />

        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <p className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[90%] text-center border-2 border-black text-black font-semibold bg-[#F9F0E3] py-1 rounded text-sm sm:text-base transition-all duration-300 group-hover:scale-105">
          {team}
        </p>
      </div>
    </div>
  )
}

export default Card
