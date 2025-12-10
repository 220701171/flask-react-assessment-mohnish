# modules/comments/comment_view.py

from flask import jsonify, request
from flask.typing import ResponseReturnValue
from .comment_service import CommentService

class CommentView:

    @staticmethod
    def create_comment() -> ResponseReturnValue:
        data = request.json
        task_id = data.get("task_id")
        text = data.get("text")

        comment = CommentService.create_comment(task_id, text)
        return jsonify(comment.to_dict()), 201

    @staticmethod
    def get_comments(task_id=None) -> ResponseReturnValue:
        comments = CommentService.get_comments(task_id)
        return jsonify([c.to_dict() for c in comments]), 200

    @staticmethod
    def update_comment(comment_id: int) -> ResponseReturnValue:
        data = request.json
        new_text = data.get("text")

        updated = CommentService.update_comment(comment_id, new_text)
        if updated is None:
            return jsonify({"message": "Comment not found"}), 404

        return jsonify(updated.to_dict()), 200

    @staticmethod
    def delete_comment(comment_id: int) -> ResponseReturnValue:
        deleted = CommentService.delete_comment(comment_id)
        if not deleted:
            return jsonify({"message": "Comment not found"}), 404

        return jsonify({"message": "Deleted"}), 200
