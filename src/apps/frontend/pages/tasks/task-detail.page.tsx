import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentService from "frontend/services/comment.service";

const TaskDetailPage = () => {
  const { id } = useParams(); // taskId from URL
  const taskId = Number(id);

  const [task, setTask] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [text, setText] = useState("");

  // ---------------------------------------
  // LOAD TASK DETAILS
  // ---------------------------------------
  const loadTask = () => {
    fetch(`/api/tasks/${taskId}`)
      .then((r) => r.json())
      .then((data) => setTask(data))
      .catch(() => console.log("Task load failed"));
  };

  // ---------------------------------------
  // LOAD COMMENTS
  // ---------------------------------------
  const loadComments = () => {
    CommentService.getComments(taskId).then((res) => {
      setComments(res.data);
    });
  };

  // ---------------------------------------
  // CREATE NEW COMMENT
  // ---------------------------------------
  const createComment = () => {
    if (!text.trim()) return;

    CommentService.createComment(taskId, text).then(() => {
      setText("");
      loadComments();
    });
  };

  // ---------------------------------------
  // DELETE COMMENT
  // ---------------------------------------
  const deleteComment = (commentId: number) => {
    CommentService.deleteComment(commentId).then(() => {
      loadComments();
    });
  };

  useEffect(() => {
    loadTask();
    loadComments();
  }, [taskId]);

  if (!task) return <div>Loading Task...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Details</h1>

      <div
        style={{
          padding: 15,
          border: "1px solid #ccc",
          borderRadius: 5,
          marginBottom: 20,
        }}
      >
        <h2>{task.title}</h2>
        <p>{task.description}</p>
      </div>

      {/* ----------------------------- */}
      {/* COMMENTS SECTION */}
      {/* ----------------------------- */}
      <h2>Comments</h2>

      <ul>
        {comments.map((c) => (
          <li key={c.id} style={{ marginBottom: 10 }}>
            {c.text}
            <button
              onClick={() => deleteComment(c.id)}
              style={{
                marginLeft: 10,
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* ADD COMMENT */}
      <div style={{ marginTop: 20 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          style={{ padding: 8, width: 250 }}
        />
        <button
          onClick={createComment}
          style={{
            marginLeft: 10,
            background: "green",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default TaskDetailPage;
