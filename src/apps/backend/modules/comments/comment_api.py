from flask import Blueprint, request, jsonify

comment_api = Blueprint("comment_api", __name__, url_prefix="/comments")

# Temporary in-memory store
COMMENTS = []

@comment_api.get("/")
def get_comments():
    return jsonify(COMMENTS), 200

@comment_api.post("/")
def add_comment():
    data = request.get_json()
    if "text" not in data:
        return jsonify({"error": "Comment text required"}), 400

    new_comment = {
        "id": len(COMMENTS) + 1,
        "text": data["text"]
    }
    COMMENTS.append(new_comment)
    return jsonify(new_comment), 201
