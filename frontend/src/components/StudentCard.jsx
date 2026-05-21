function StudentCard({

  student,
  refreshStudents,
  setSelectedStudent

}) {

  const token = localStorage.getItem("access");

  const deleteStudent = async () => {

    await fetch(
      `http://127.0.0.1:8000/api/students/update-delete/${student.id}/`,
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    refreshStudents();
  };

  const editStudent = () => {

    setSelectedStudent(student);

  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-5 mb-5">

      <h2 className="text-2xl font-bold text-blue-600">
        {student.name}
      </h2>

      <p className="text-gray-700 mt-2">
        Marks: {student.marks}
      </p>

      <div className="mt-4">

        <button
          onClick={editStudent}
          className="bg-yellow-400 px-4 py-2 rounded mr-3"
        >
          Edit
        </button>

        <button
          onClick={deleteStudent}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>

  );
}

export default StudentCard;