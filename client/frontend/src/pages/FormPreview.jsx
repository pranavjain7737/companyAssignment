

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

import { useParams } from "react-router-dom";

const FormPreview = () => {

  const {id} = useParams();

  const [form, setForm] = useState(null);

  const [answers, setAnswers] = useState({});

  const fetchForm = async() => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/forms/${id}`
      );

      setForm(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchForm();
  }, []);

  const handleChange = (label,value) => {

    setAnswers({
      ...answers,
      [label]: value
    });
  };

  const submitForm = async() => {

    try {

      const responseData = {
        formId: form._id,
        answers
      };

      await axios.post(
        "http://localhost:5000/api/responses",
        responseData
      );

      toast.success("Form Submitted");

    } catch (error) {

      console.log(error);

      toast.error("Submission Failed");
    }
  };

  if(!form){

    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white text-2xl">
        Loading...
      </div>
    )
  }

  return (

    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">

      <div className="w-full max-w-3xl bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

        <h1 className="text-5xl font-bold text-white mb-3">
          {form.title}
        </h1>

        <p className="text-slate-400 mb-10">
          Fill the form below
        </p>

        <div className="space-y-6">

          {form.fields.map((field,index) => (

            <div key={index}>

              <label className="block text-white mb-3 text-lg">

                {field.label}

                {field.required && (
                  <span className="text-red-500 ml-1">
                    *
                  </span>
                )}

              </label>

              {(field.type === "text" ||
                field.type === "email" ||
                field.type === "number") && (

                <input
                  type={field.type}
                  onChange={(e) =>
                    handleChange(
                      field.label,
                      e.target.value
                    )
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none"
                />

              )}

              {field.type === "textarea" && (

                <textarea
                  onChange={(e) =>
                    handleChange(
                      field.label,
                      e.target.value
                    )
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none h-32"
                />

              )}

              {field.type === "dropdown" && (

                <select
                  onChange={(e) =>
                    handleChange(
                      field.label,
                      e.target.value
                    )
                  }
                  className="w-full bg-[#1e293b] border border-white/10 rounded-2xl p-4 text-white outline-none"
                >

                  <option>
                    Select Option
                  </option>

                </select>

              )}

            </div>

          ))}

          <button
            onClick={submitForm}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold mt-5"
          >

            Submit Form

          </button>

        </div>

      </div>

    </div>
  )
};

export default FormPreview;