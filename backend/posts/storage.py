# Initial dataset with the default post
posts = [
    {
        "id": 1,
        "title": "Hello World",
        "body": "My first post"
    }
]

# Track the next ID to assign. Initial is 1, so the next generated will be 2.
current_id = 1

def get_all_posts():
    """Returns a list of all posts."""
    return posts

def add_post(title, body):
    """Creates a new post with a unique incrementing ID and appends it to storage."""
    global current_id
    current_id += 1
    new_post = {
        "id": current_id,
        "title": title,
        "body": body
    }
    posts.append(new_post)
    return new_post

def delete_post(post_id):
    """Deletes a post by ID. Returns True if deleted, False if post was not found."""
    for index, post in enumerate(posts):
        if post["id"] == post_id:
            posts.pop(index)
            return True
    return False
