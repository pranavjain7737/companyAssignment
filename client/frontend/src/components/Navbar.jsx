const Navbar = () => {

  return (

    <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-1">
          Manage your dynamic forms
        </p>

      </div>

      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
        P
      </div>

    </div>
  )
};

export default Navbar;