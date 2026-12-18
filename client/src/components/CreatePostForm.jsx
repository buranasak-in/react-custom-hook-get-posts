
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePostForm() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const navigate = useNavigate();

  // Handle Input Change
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Create Post
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(
        "http://localhost:4000/posts",
        formData
      );

      navigate("/");
    } catch (error) {
      console.error("Create post failed:", error);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Post Form</h1>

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
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreatePostForm;
