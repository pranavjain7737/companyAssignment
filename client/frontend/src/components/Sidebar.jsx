
import { useNavigate } from "react-router-dom";

import {
  FaPlus,
  FaList,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

const Sidebar = () => {

  const navigate = useNavigate();

  return (

    <div className="w-[260px] bg-white/5 border-r border-white/10 backdrop-blur-xl p-6 flex flex-col justify-between">

      <div>

        <h1 className="text-3xl font-bold text-white mb-10">
          Form<span className="text-blue-500">Builder</span>
        </h1>

        <div className="space-y-3">

          <button
            onClick={() => navigate("/create-form")}
            className="w-full flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition-all p-4 rounded-2xl text-white font-medium"
          >

            <FaPlus />

            Create Form

          </button>

          <button
            onClick={() => navigate("/my-forms")}
            className="w-full flex items-center gap-3 hover:bg-white/10 transition-all p-4 rounded-2xl text-slate-300"
          >

            <FaList />

            My Forms

          </button>

          <button
            onClick={() => navigate("/responses")}
            className="w-full flex items-center gap-3 hover:bg-white/10 transition-all p-4 rounded-2xl text-slate-300"
          >

            <FaChartBar />

            Analytics

          </button>

        </div>

      </div>

      <button className="w-full flex items-center gap-3 hover:bg-red-500/20 transition-all p-4 rounded-2xl text-red-400">

        <FaSignOutAlt />

        Logout

      </button>

    </div>
  )
};

export default Sidebar;