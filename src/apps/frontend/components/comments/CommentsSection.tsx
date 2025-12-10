import React, { useEffect, useState } from "react";
import { CommentService } from "frontend/services/comment.service";

interface Comment {
  id: number;
  task_id: number;
  text: string;
}

interface Props {
  taskId: number;
}

const CommentsSection: React.FC<Props> = ({ taskId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // Load comments
  const loadComments = () => {
    CommentService.getComments(taskId).then((res) => {
      setComments(res.data);
    });
  };

  useEffect(() => {
    loadComments();
  }, [taskId]);

  // Create comment
  const createComment = () => {
    if (!text.trim()) return;

    CommentService.createComment(taskId, text).then(() => {
      setText("");
      loadComments();
    });
  };

  // Start editing
  const startEdit = (comment: Comment) => {
    setEditingId(comment.id);
    setEditingText(comment.text);
  };

  // Save edited comment
  const saveEdit = () => {
    if (!editingText.trim() || editingId === null) return;

    CommentService.updateComment(editingId, editingText).then(() => {
      setEditingId(null);
      setEditingText("");
      loadComments();
    });
  };

  // Delete comment
  const deleteComment = (id: number) => {
    CommentService.deleteComment(id).then(() => {
      loadComments();
    });
  };

  return (
    <div style={{ padding: "16px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3>Comments</h3>

      {/* Add Comment */}
      <div style={{ marginBottom: "12px" }}>
        <input
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ padding: "8px", width: "70%" }}
        />
        <button onClick={createComment} style={{ marginLeft: "8px" }}>
          Add
        </button>
      </div>

      {/* Comments List */}
      {comments.map((c) => (
        <div
          key={c.id}
          style={{
            background: "#f9f9f9",
            marginBottom: "8px",
            padding: "10px",
            borderRadius: "6px",
          }}
        >
          {editingId === c.id ? (
            <>
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
              />
              <button onClick={saveEdit} style={{ marginLeft: "6px" }}>
                Save
              </button>
              <button onClick={() => setEditingId(null)} style={{ marginLeft: "6px" }}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <p>{c.text}</p>
              <button onClick={() => startEdit(c)}>Edit</button>
              <button
                onClick={() => deleteComment(c.id)}
                style={{ marginLeft: "6px", color: "red" }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default CommentsSection;
