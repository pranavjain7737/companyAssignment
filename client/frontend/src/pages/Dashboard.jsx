
import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaWpforms,
  FaUsers,
  FaChartLine
} from "react-icons/fa";

const Dashboard = () => {

  return (

    <div className="min-h-screen bg-[#020617] flex overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl top-[-100px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-1 p-8 relative z-10">

        <Navbar />

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">
                  Total Forms
                </p>

                <h1 className="text-5xl font-bold text-white mt-3">
                  12
                </h1>

              </div>

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-2xl">
                <FaWpforms />
              </div>

            </div>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">
                  Total Responses
                </p>

                <h1 className="text-5xl font-bold text-white mt-3">
                  340
                </h1>

              </div>

              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">
                <FaUsers />
              </div>

            </div>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">
                  Growth
                </p>

                <h1 className="text-5xl font-bold text-white mt-3">
                  +24%
                </h1>

              </div>

              <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 text-2xl">
                <FaChartLine />
              </div>

            </div>

          </div>

        </div>

        {/* Recent Forms */}

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 mt-8">

          <h2 className="text-2xl font-bold text-white mb-6">
            Recent Forms
          </h2>

          <div className="space-y-4">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between">

              <div>

                <h3 className="text-white text-lg font-semibold">
                  Contact Form
                </h3>

                <p className="text-slate-400">
                  Created 2 days ago
                </p>

              </div>

              <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white">
                View
              </button>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between">

              <div>

                <h3 className="text-white text-lg font-semibold">
                  Feedback Form
                </h3>

                <p className="text-slate-400">
                  Created yesterday
                </p>

              </div>

              <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white">
                View
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
};

export default Dashboard;