# modules/comments/comment_router.py

from flask import Blueprint
from .comment_view import CommentView

# IMPORTANT FIX:
# Use prefix = "/comments" (NOT /api/comments)
# Because api_blueprint already adds "/api"
comment_router = Blueprint("comment_router", __name__, url_prefix="/comments")

# CREATE comment
comment_router.add_url_rule(
    "/", view_func=CommentView.create_comment, methods=["POST"]
)

# GET comments for a task
comment_router.add_url_rule(
    "/task/<int:task_id>", view_func=CommentView.get_comments, methods=["GET"]
)

# UPDATE comment
comment_router.add_url_rule(
    "/<int:comment_id>", view_func=CommentView.update_comment, methods=["PUT"]
)

# DELETE comment
comment_router.add_url_rule(
    "/<int:comment_id>", view_func=CommentView.delete_comment, methods=["DELETE"]
)
