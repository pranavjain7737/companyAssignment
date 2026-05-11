
import { useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaPlus,
  FaTrash
} from "react-icons/fa";

const CreateForm = () => {

  const [formTitle, setFormTitle] = useState("");

  const [fields, setFields] = useState([]);

  const addField = () => {

    const newField = {
      id: Date.now(),
      label: "",
      type: "text",
      required: false,
      options: []
    };

    setFields([...fields, newField]);
  };

  const updateField = (id, key, value) => {

    const updatedFields = fields.map((field) => {

      if(field.id === id){
        return {
          ...field,
          [key]: value
        };
      }

      return field;
    });

    setFields(updatedFields);
  };

  const deleteField = (id) => {

    const filtered = fields.filter(
      (field) => field.id !== id
    );

    setFields(filtered);
  };

  const saveForm = async() => {

    try {

      const formData = {
        title: formTitle,
        fields
      };

      const res = await axios.post(
        "http://localhost:5000/api/forms",
        formData
      );

      alert("Form Saved Successfully");

      console.log(res.data);

    } catch (error) {

      console.log(error);

      alert("Error Saving Form");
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

        <div className="flex items-center justify-between mt-8">

          <div>

            <h1 className="text-4xl font-bold text-white">
              Create Form
            </h1>

            <p className="text-slate-400 mt-2">
              Build dynamic forms visually
            </p>

          </div>

          <div className="flex gap-4">

            <button
              onClick={addField}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-2xl text-white flex items-center gap-3"
            >

              <FaPlus />

              Add Field

            </button>

            <button
              onClick={saveForm}
              className="bg-green-600 hover:bg-green-700 px-6 py-4 rounded-2xl text-white flex items-center gap-3"
            >

              Save Form

            </button>

          </div>

        </div>

        {/* Form Title */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mt-8">

          <label className="text-slate-300 block mb-3">
            Form Title
          </label>

          <input
            type="text"
            placeholder="Enter form title"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none"
          />

        </div>

        {/* Fields */}

        <div className="space-y-6 mt-8">

          {fields.map((field) => (

            <div
              key={field.id}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >

              <div className="flex items-center justify-between mb-5">

                <h2 className="text-white text-xl font-semibold">
                  Field
                </h2>

                <button
                  onClick={() => deleteField(field.id)}
                  className="text-red-400 hover:text-red-500"
                >

                  <FaTrash />

                </button>

              </div>

              {/* Label */}

              <div className="mb-5">

                <label className="text-slate-300 block mb-2">
                  Field Label
                </label>

                <input
                  type="text"
                  placeholder="Enter label"
                  value={field.label}
                  onChange={(e) =>
                    updateField(
                      field.id,
                      "label",
                      e.target.value
                    )
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none"
                />

              </div>

              {/* Type */}

              <div className="mb-5">

                <label className="text-slate-300 block mb-2">
                  Field Type
                </label>

                <select
                  value={field.type}
                  onChange={(e) =>
                    updateField(
                      field.id,
                      "type",
                      e.target.value
                    )
                  }
                  className="w-full bg-[#0f172a] border border-white/10 rounded-2xl p-4 text-white outline-none"
                >

                  <option value="text">Text</option>

                  <option value="email">Email</option>

                  <option value="number">Number</option>

                  <option value="textarea">Textarea</option>

                  <option value="dropdown">Dropdown</option>

                  <option value="radio">Radio</option>

                  <option value="checkbox">Checkbox</option>

                </select>

              </div>

              {/* Required */}

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={field.required}
                  onChange={(e) =>
                    updateField(
                      field.id,
                      "required",
                      e.target.checked
                    )
                  }
                />

                <label className="text-slate-300">
                  Required Field
                </label>

              </div>

            </div>

          ))}

        </div>

        {/* Live Preview */}

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

          <h2 className="text-3xl font-bold text-white mb-8">
            Live Preview
          </h2>

          <div className="bg-[#0f172a] rounded-3xl p-8 border border-white/10">

            <h1 className="text-4xl font-bold text-white mb-2">
              {formTitle || "Untitled Form"}
            </h1>

            <p className="text-slate-400 mb-10">
              Dynamic form preview
            </p>

            <div className="space-y-6">

              {fields.map((field) => (

                <div key={field.id}>

                  <label className="block text-white mb-3 text-lg">

                    {field.label || "Untitled Field"}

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
                      placeholder={`Enter ${field.label}`}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none"
                    />

                  )}

                  {field.type === "textarea" && (

                    <textarea
                      placeholder={`Enter ${field.label}`}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none h-32"
                    />

                  )}

                  {field.type === "dropdown" && (

                    <select
                      className="w-full bg-[#1e293b] border border-white/10 rounded-2xl p-4 text-white outline-none"
                    >

                      <option>
                        Select Option
                      </option>

                    </select>

                  )}

                  {field.type === "radio" && (

                    <div className="flex gap-6">

                      <label className="flex items-center gap-2 text-slate-300">

                        <input type="radio" />

                        Option 1

                      </label>

                      <label className="flex items-center gap-2 text-slate-300">

                        <input type="radio" />

                        Option 2

                      </label>

                    </div>

                  )}

                  {field.type === "checkbox" && (

                    <div className="flex gap-6">

                      <label className="flex items-center gap-2 text-slate-300">

                        <input type="checkbox" />

                        Option 1

                      </label>

                      <label className="flex items-center gap-2 text-slate-300">

                        Option 2

                      </label>

                    </div>

                  )}

                </div>

              ))}

              {fields.length > 0 && (

                <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold mt-5">

                  Submit Form

                </button>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  )
};

export default CreateForm;