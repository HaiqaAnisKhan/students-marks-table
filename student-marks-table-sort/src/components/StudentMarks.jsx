import "./StudentMarks.css"
import { useState } from "react";
export function StudentMarks() {
    const [subjectFilter, setSubjectFilter] = useState("");
    const showMath = subjectFilter === "" || subjectFilter.toLowerCase() === "math";
    const showScience = subjectFilter === "" || subjectFilter.toLowerCase() === "science";
    const showEnglish = subjectFilter === "" || subjectFilter.toLowerCase() === "english";
    const showUrdu = subjectFilter === "" || subjectFilter.toLowerCase() === "urdu";
    const [students, setStudents] = useState([
        {
            roll: 1,
            name: "Haiqa Anis Khan",
            subjects: [
                { name: "Math", marks: 85 },
                { name: "English", marks: 86 },
                { name: "Science", marks: 82.5 },
                { name: "Urdu", marks: 67 },

            ]
        },
        {
            roll: 2,
            name: "Maha Hasan",
            subjects: [
                { name: "Science", marks: 82 },
                { name: "Urdu", marks: 83 },
            ]
        },
        {
            roll: 3,
            name: "Zareesha Waqar",
            subjects: [
                { name: "Math", marks: 92 },
                { name: "Science", marks: 88 },
                { name: "English", marks: 56 },
                { name: "Urdu", marks: 94 },
            ]
        }, {
            roll: 4,
            name: "Abdullah Anis Khan",
            subjects: [
                { name: "Math", marks: 92.5 },
                { name: "English", marks: 74 }
            ]
        }, {
            roll: 5,
            name: "Sasha Khan",
            subjects: [
                { name: "Math", marks: 78 },
                { name: "English", marks: 92 }
            ]
        }, {
            roll: 6,
            name: "Momin Arif",
            subjects: [
                { name: "Math", marks: 89.5 },
                { name: "Science", marks: 88 },
                { name: "English", marks: 92 },
                { name: "Urdu", marks: 75 }
            ]
        }, {
            roll: 7,
            name: "Zainab Iman Khan",
            subjects: [
                { name: "Math", marks: 93 },
                { name: "Science", marks: 92 },
                { name: "English", marks: 97 },
                { name: "Urdu", marks: 79.5 }
            ]
        }
    ]);
    function deleteStudent(roll) {
        const filtered = students.filter(
            student => student.roll !== roll
        );
        setStudents(filtered);
    }
    const filteredStudents = students.filter(student =>
        subjectFilter === "" ||
        student.subjects.some(sub => sub.name.toLowerCase() === subjectFilter.toLowerCase())
    );
    function sortByTotalMarks() {
        const sorted = [...students].sort((a, b) => {
            const totalA = a.subjects.reduce((sum, s) => sum + s.marks, 0);
            const totalB = b.subjects.reduce((sum, s) => sum + s.marks, 0);
            return totalB - totalA;
        });
        setStudents(sorted);
    }
    return (
        <div className="container">
            <h1>Student Marks Table</h1>
            <div className="filter-bar">
                <label>Filter by subject: </label>
                <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                >
                    <option value="">All</option>   {/* Show all students */}
                    <option value="Math">Math</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                    <option value="Urdu">Urdu</option>
                </select>
                <button onClick={sortByTotalMarks}>Sort</button>
            </div>
            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Roll</th>
                        <th>Name</th>
                        {showMath && <th>Math</th>}
                        {showScience && <th>Science</th>}
                        {showEnglish && <th>English</th>}
                        {showUrdu && <th>Urdu</th>}
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.map(student => (
                        <tr key={student.roll}>
                            <td>{student.roll}</td>
                            <td>{student.name}</td>
                            {showMath && <td>{student.subjects.find(s => s.name === "Math")?.marks || "-"}</td>}
                            {showScience && <td>{student.subjects.find(s => s.name === "Science")?.marks || "-"}</td>}
                            {showEnglish && <td>{student.subjects.find(s => s.name === "English")?.marks || "-"}</td>}
                            {showUrdu && <td>{student.subjects.find(s => s.name === "Urdu")?.marks || "-"}</td>}
                            <td>{student.subjects.reduce((sum, s) => sum + s.marks, 0)}</td>
                            <td>
                                <button onClick={() => deleteStudent(student.roll)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
