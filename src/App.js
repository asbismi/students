import React, { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRoll, setEditRoll] = useState("");
  const [editClass, setEditClass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !roll || !studentClass) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some((s) => s.roll === roll);
    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name,
      roll,
      class: studentClass
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setStudentClass("");
  };

  const handleDelete = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditRoll(student.roll);
    setEditClass(student.class);
  };

  const handleSave = (id) => {

    if (!editName || !editRoll || !editClass) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some(
      (s) => s.roll === editRoll && s.id !== id
    );

    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, name: editName, roll: editRoll, class: editClass }
        : student
    );

    setStudents(updatedStudents);
    setEditId(null);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h2>Student List Management</h2>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <input
          type="text"
          placeholder="Class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />

        <button type="submit">Add Student</button>

      </form>

      <input
        type="text"
        placeholder="Search student by name..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>

                <td>{student.id}</td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    student.name
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editRoll}
                      onChange={(e) => setEditRoll(e.target.value)}
                    />
                  ) : (
                    student.roll
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      value={editClass}
                      onChange={(e) => setEditClass(e.target.value)}
                    />
                  ) : (
                    student.class
                  )}
                </td>

                <td>

                  {editId === student.id ? (
                    <>
                      <button onClick={() => handleSave(student.id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(student)}>Edit</button>
                      <button onClick={() => handleDelete(student.id)}>Delete</button>
                    </>
                  )}

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;