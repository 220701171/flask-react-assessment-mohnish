# modules/comments/comment_model.py

class Comment:
    def __init__(self, id: int, task_id: int, text: str):
        self.id = id
        self.task_id = task_id
        self.text = text

    def to_dict(self):
        return {"id": self.id, "task_id": self.task_id, "text": self.text}
