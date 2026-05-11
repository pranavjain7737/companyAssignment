import { useEffect, useState } from "react";

import axios from "axios";

import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Responses = () => {

  const {id} = useParams();

  const [responses, setResponses] = useState([]);

  const fetchResponses = async() => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/responses/${id}`
      );

      setResponses(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchResponses();
  }, []);

  return (

    <div className="min-h-screen bg-[#020617] flex">

      <Sidebar />

      <div className="flex-1 p-8 overflow-y-auto">

        <Navbar />

        <div className="mt-8">

          <h1 className="text-4xl font-bold text-white">
            Form Responses
          </h1>

          <p className="text-slate-400 mt-2">
            View submitted responses
          </p>

        </div>

        <div className="space-y-6 mt-10">

          {responses.map((response,index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >

              <h2 className="text-2xl font-bold text-white mb-6">
                Response #{index + 1}
              </h2>

              <div className="space-y-4">

                {Object.entries(response.answers).map(([key,value],i) => (

                  <div
                    key={i}
                    className="bg-white/5 rounded-2xl p-4"
                  >

                    <p className="text-slate-400 mb-1">
                      {key}
                    </p>

                    <h3 className="text-white text-lg">
                      {value}
                    </h3>

                  </div>

                ))}

              </div>

            </div>

          ))}

          {responses.length === 0 && (

            <div className="text-center text-slate-400 text-xl mt-20">
              No Responses Yet
            </div>

          )}

        </div>

      </div>

    </div>
  )
};

export default Responses;