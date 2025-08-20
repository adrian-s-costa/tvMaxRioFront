const LaptopsCard = () => {
  return (
    <div className="flex items-center justify-center w-[33%]">
      <div className="gap-5 w-full h-[160px] bg-linear-to-tr from-[#0F0F0F] from-70% to-[#e5000025] to-100% rounded-xl flex flex-row justify-center items-center border border-[#262626]">
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 bg-red-600 rounded-md flex items-center justify-center">
            <i className="fas fa-laptop text-white"></i>
          </div>
        </div>
        <h3 className="text-white text-center text-xl font-semibold">Laptops</h3>
      </div>
    </div>
  );
}

export default LaptopsCard;
