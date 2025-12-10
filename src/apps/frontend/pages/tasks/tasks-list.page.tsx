import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const TasksListPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((r) => r.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <div>
      <h1>Tasks</h1>

      {tasks.map((t) => (
        <div key={t.id}>
          <Link to={`/tasks/${t.id}`}>
            <h3>{t.title}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default TasksListPage;
