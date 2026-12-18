import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditPostForm({ postId }) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  // Get Post by ID
  const getPostById = async () => {
    try {
      setIsLoading(true);
      setIsError(false);

      const result = await axios(`http://localhost:4000/posts/${postId}`);

      setFormData({
        title: result.data.data.title,
        content: result.data.data.content,
      });
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPostById();
  }, [postId]);

  // Handle Input Change
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Update Post
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.put(`http://localhost:4000/posts/${postId}`, formData);

      navigate("/");
    } catch (error) {
      setIsError(true);
    }
  };

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>Request failed</h2>;
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Edit Post Form</h1>

      <div className="input-container">
        <label>
          Title
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here"
            value={formData.title}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="input-container">
        <label>
          Content
          <textarea
            id="content"
            name="content"
            placeholder="Enter content here"
            value={formData.content}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditPostForm;
