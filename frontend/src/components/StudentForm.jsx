import { useEffect, useState } from "react";

function StudentForm({

  refreshStudents,
  selectedStudent,
  setSelectedStudent

}) {

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const token = localStorage.getItem("access");

  useEffect(() => {

    if (selectedStudent) {

      setName(selectedStudent.name);
      setMarks(selectedStudent.marks);

    }

  }, [selectedStudent]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const studentData = {
      name,
      marks
    };

    if (selectedStudent) {

      await fetch(
        `http://127.0.0.1:8000/api/students/update-delete/${selectedStudent.id}/`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(studentData)
        }
      );

      setSelectedStudent(null);

    } else {

      await fetch(
        "http://127.0.0.1:8000/api/students/",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(studentData)
        }
      );
    }

    refreshStudents();

    setName("");
    setMarks("");
  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-6 mb-8">

      <h2 className="text-2xl font-bold mb-5 text-blue-600">

        {selectedStudent ? "Update Student" : "Add Student"}

      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 w-full rounded mb-4"
        />

        <input
          type="number"
          placeholder="Enter marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          className="border p-3 w-full rounded mb-4"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >

          {selectedStudent ? "Update" : "Add"}

        </button>

      </form>

    </div>

  );
}

export default StudentForm;