import React, { useState, useEffect } from "react";
import Display from "./Display";
import Task from "./Task";
import ColorBox from "./ColorBox";
import StudentCard from "./StudentCard";
import Clock from "./Clock";

function App() {
  // --- Bài 1: Counter ---
  const [count, setCount] = useState(0);

  // --- Bài 2: Todo List ---
  const [job, setJob] = useState("");
  const [jobs, setJobs] = useState([]);

  const addJob = () => {
    if (job.trim() !== "") {
      setJobs(jobs.concat(job));
      setJob("");
    }
  };

  // --- Bài 3: Đổi màu nền ---
  const [color, setColor] = useState("red");
  const colors = ["red", "green", "blue", "yellow"];

  // --- Bài 4: Danh sách sinh viên ---
  const students = [
    { name: "Nguyễn Văn A", age: 30, className: "CNTT1" },
    { name: "Trần Thị B", age: 31, className: "CNTT2" },
    { name: "Lê Văn C", age: 32, className: "CNTT3" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      
      <h2>Bài 1: Đếm số:</h2>
      <Display number={count} />
      
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>

      <hr />

      
      <h2>Bài 2: Danh sách công việc</h2>
      <input
        type="text"
        value={job}
        onChange={(e) => setJob(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addJob}>Thêm</button>

      <ul>
        {jobs.map((item, index) => (
          <li key={index}>
            <Task name={item} />
          </li>
        ))}
      </ul>

      <hr />

      
      <h2>Bài 3: Đổi màu nền</h2>
      <div>
        {colors.map((c) => (
          <button key={c} onClick={() => setColor(c)} style={{ marginRight: "5px" }}>
            {c}
          </button>
        ))}
      </div>
      <ColorBox color={color} />

      <hr />

      
      <h2>Bài 4: Thông tin sinh viên</h2>
      {students.map((s, index) => (
        <StudentCard
          key={index}
          name={s.name}
          age={s.age}
          className={s.className}
        />
      ))}

      <hr />
      <h2>Bài 5: Đồng hồ</h2>
      <Clock />
    </div>
  );
}

export default App;
