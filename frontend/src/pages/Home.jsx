import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";

function Home() {

  const navigate = useNavigate();

  const [students, setStudents] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [search, setSearch] = useState("");

  const [sortType, setSortType] = useState("");

  const token = localStorage.getItem("access");

  const handleLogout = () => {

    localStorage.removeItem("access");

    navigate("/");

  };

  const fetchStudents = async () => {

    const response = await fetch(
      "http://127.0.0.1:8000/api/students/",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (Array.isArray(data)) {

      setStudents(data);

    } else {

      setStudents([]);

      console.log(data);

    }
  };

  useEffect(() => {

    fetchStudents();

  }, []);

  let filteredStudents = students.filter((student) =>

    student.name.toLowerCase().includes(search.toLowerCase())

  );

  if (sortType === "name") {

    filteredStudents.sort((a, b) =>

      a.name.localeCompare(b.name)

    );

  }

  if (sortType === "high") {

    filteredStudents.sort((a, b) =>

      b.marks - a.marks

    );

  }

  if (sortType === "low") {

    filteredStudents.sort((a, b) =>

      a.marks - b.marks

    );

  }

  const totalStudents = students.length;

  const totalMarks = students.reduce(
    (total, student) => total + Number(student.marks),
    0
  );

  const averageMarks =
    totalStudents > 0
      ? (totalMarks / totalStudents).toFixed(2)
      : 0;

  const highestMarks =
    totalStudents > 0
      ? Math.max(...students.map(student => Number(student.marks)))
      : 0;

  return (

    <div className="bg-gray-100 min-h-screen p-10">

      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">
            Student Management System
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

        <div className="flex gap-4 mb-6">

          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 w-full rounded"
          />

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="border p-3 rounded"
          >

            <option value="">
              Sort
            </option>

            <option value="name">
              Name A-Z
            </option>

            <option value="high">
              Highest Marks
            </option>

            <option value="low">
              Lowest Marks
            </option>

          </select>

        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">

          <div className="bg-blue-500 text-white p-5 rounded-xl shadow">

            <h2 className="text-xl font-bold">
              Total Students
            </h2>

            <p className="text-3xl mt-2">
              {totalStudents}
            </p>

          </div>

          <div className="bg-green-500 text-white p-5 rounded-xl shadow">

            <h2 className="text-xl font-bold">
              Average Marks
            </h2>

            <p className="text-3xl mt-2">
              {averageMarks}
            </p>

          </div>

          <div className="bg-red-500 text-white p-5 rounded-xl shadow">

            <h2 className="text-xl font-bold">
              Highest Marks
            </h2>

            <p className="text-3xl mt-2">
              {highestMarks}
            </p>

          </div>

        </div>

        <StudentForm
          refreshStudents={fetchStudents}
          selectedStudent={selectedStudent}
          setSelectedStudent={setSelectedStudent}
        />

        <div className="mt-8">

          {filteredStudents.map((student) => (

            <StudentCard

              key={student.id}

              student={student}

              refreshStudents={fetchStudents}

              setSelectedStudent={setSelectedStudent}

            />

          ))}

        </div>

      </div>

    </div>

  );
}

export default Home;