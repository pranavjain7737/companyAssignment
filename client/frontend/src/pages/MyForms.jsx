
import { useEffect, useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaEye,
  FaTrash,
  FaChartBar
} from "react-icons/fa";

const MyForms = () => {

  const navigate = useNavigate();

  const [forms, setForms] = useState([]);

  const fetchForms = async() => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/forms"
      );

      setForms(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const deleteForm = async(id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/forms/${id}`
      );

      fetchForms();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-[#020617] flex">

      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div className="flex-1 p-8 overflow-y-auto">

        <Navbar />

        {/* Header */}

        <div className="mt-8">

          <h1 className="text-4xl font-bold text-white">
            My Forms
          </h1>

          <p className="text-slate-400 mt-2">
            Manage your saved forms
          </p>

        </div>

        {/* Forms Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">

          {forms.map((form) => (

            <div
              key={form._id}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >

              <div className="flex items-start justify-between">

                <div>

                  <h2 className="text-2xl font-bold text-white">
                    {form.title}
                  </h2>

                  <p className="text-slate-400 mt-2">
                    {form.fields.length} Fields
                  </p>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-2xl">
                  📄
                </div>

              </div>

              {/* Fields */}

              <div className="mt-6 space-y-3">

                {form.fields.slice(0,3).map((field,index) => (

                  <div
                    key={index}
                    className="bg-white/5 rounded-2xl px-4 py-3 text-slate-300"
                  >

                    {field.label || "Untitled Field"}

                  </div>

                ))}

              </div>

              {/* Buttons */}

              <div className="flex gap-3 mt-8">

                <button
                  onClick={() => navigate(`/form/${form._id}`)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-2xl text-white flex items-center justify-center gap-2"
                >

                  <FaEye />

                  View

                </button>

                <button
                  onClick={() => navigate(`/responses/${form._id}`)}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 transition-all py-3 rounded-2xl text-white flex items-center justify-center gap-2"
                >

                  <FaChartBar />

                  Responses

                </button>

                <button
                  onClick={() => deleteForm(form._id)}
                  className="flex-1 bg-red-500/20 hover:bg-red-500/30 transition-all py-3 rounded-2xl text-red-400 flex items-center justify-center gap-2"
                >

                  <FaTrash />

                  Delete

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
};

export default MyForms;