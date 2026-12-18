
import { useNavigate, useParams } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { posts, isError, isLoading } = useBlogPosts();

  const currentPost = posts.find((post) => String(post.id) === id);

  return (
    <div>
      <h1>View Post Page</h1>

      <div className="view-post-container">
        {isLoading ? (
          <h2>Loading ....</h2>
        ) : isError ? (
          <h2>Request failed</h2>
        ) : currentPost ? (
          <>
            <h2>{currentPost.title}</h2>
            <p>{currentPost.content}</p>
          </>
        ) : (
          <h2>Post not found</h2>
        )}
      </div>

      <hr />

      <div className="show-all-posts-container">
        <h2>All Posts</h2>

        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>

              <div className="post-actions">
                <button
                  className="view-button"
                  onClick={() => navigate(`/post/view/${post.id}`)}
                >
                  View post
                </button>

                <button
                  className="edit-button"
                  onClick={() => navigate(`/post/edit/${post.id}`)}
                >
                  Edit post
                </button>
              </div>
            </div>
          );
        })}

        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
