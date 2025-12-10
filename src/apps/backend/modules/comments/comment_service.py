# modules/comments/comment_service.py

from typing import List, Optional
from .comment_model import Comment

class CommentService:
    _comments: List[Comment] = []
    _id_counter: int = 1

    @classmethod
    def create_comment(cls, task_id: int, text: str) -> Comment:
        comment = Comment(id=cls._id_counter, task_id=task_id, text=text)
        cls._comments.append(comment)
        cls._id_counter += 1
        return comment

    @classmethod
    def get_comments(cls, task_id: Optional[int] = None) -> List[Comment]:
        if task_id is None:
            return cls._comments
        return [c for c in cls._comments if c.task_id == task_id]

    @classmethod
    def update_comment(cls, comment_id: int, new_text: str) -> Optional[Comment]:
        for c in cls._comments:
            if c.id == comment_id:
                c.text = new_text
                return c
        return None

    @classmethod
    def delete_comment(cls, comment_id: int) -> bool:
        for c in cls._comments:
            if c.id == comment_id:
                cls._comments.remove(c)
                return True
        return False
