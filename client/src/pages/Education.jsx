import { useState } from "react";

const Education = () => {
  const [educations, setEducations] = useState([]);
  const [degree, setDegree] = useState("");
  const [college, setCollege] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [description, setDescription] = useState("");

  const handleAddEducation = () => {
    if (!degree || !college) return;

    const newEducation = {
      id: Date.now(),
      degree,
      college,
      startYear,
      endYear: endYear || "Present",
      description,
    };

    setEducations([...educations, newEducation]);
    // Reset form
    setDegree("");
    setCollege("");
    setStartYear("");
    setEndYear("");
    setDescription("");
  };

  const handleDeleteEducation = (id) => {
    setEducations(educations.filter((edu) => edu.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Education</h2>

      {/* Form to add new education */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8 border border-gray-200">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Add Education</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Degree (e.g., Bachelor of Science in Computer Science)"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="College / University"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Start Year (e.g., 2018)"
            value={startYear}
            onChange={(e) => setStartYear(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="End Year (or 'Present')"
            value={endYear}
            onChange={(e) => setEndYear(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <textarea
          placeholder="Description (GPA, honors, relevant coursework, achievements...)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          className="w-full mt-4 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddEducation}
          className="mt-6 px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition duration-200 shadow-md"
        >
          Add Education
        </button>
      </div>

      {/* List of education entries */}
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-gray-700 mb-4">
          Your Education History
        </h3>
        {educations.length === 0 ? (
          <p className="text-gray-500 italic text-center py-8">
            No education entries yet. Add your first one above!
          </p>
        ) : (
          educations.map((edu) => (
            <div
              key={edu.id}
              className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800">{edu.degree}</h4>
                  <p className="text-lg text-blue-600 font-medium mt-1">{edu.college}</p>
                  <p className="text-gray-600 mt-2">
                    {edu.startYear} – {edu.endYear}
                  </p>
                  {edu.description && (
                    <p className="text-gray-700 mt-3 leading-relaxed">{edu.description}</p>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteEducation(edu.id)}
                  className="text-red-500 hover:text-red-700 font-medium ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Education;