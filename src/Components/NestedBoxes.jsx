const NestedBoxes = () => {
  // Array of sizes (width & height)
  const sizes = [
    { w: 490, h: 290, color: "#EFAF07" },
    { w: 460, h: 260, color: "#F9F0E3" },
    { w: 430, h: 230, color: "#EFAF07" },
    { w: 400, h: 200, color: "#F9F0E3" },
    { w: 370, h: 170, color: "#EFAF07" },
    { w: 340, h: 140, color: "#F9F0E3" },
    { w: 310, h: 110, color: "#EFAF07" },
    { w: 280, h: 80,  color: "#F9F0E3" },
    { w: 250, h: 50,  color: "#EFAF07" },
    { w: 220, h: 20,  color: "#F9F0E3" },
  ];

  return (
    // Hidden on small & medium screens, flex only on lg+
    <div className="hidden lg:flex justify-center items-center">
      {sizes.reduceRight((children, { w, h, color }, index) => (
        <div
          key={index}
          className="flex justify-center items-center transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
          style={{
            width: w,
            height: h,
            backgroundColor: color,
            border: "3px solid black",
          }}
        >
          {children}

          {index === sizes.length - 1 && (
            <span className="text-black text-sm sm:text-base font-bold select-none">
              Something’s inside 👀
            </span>
          )}
        </div>
      ), null)}
    </div>
  );
};

export default NestedBoxes;
