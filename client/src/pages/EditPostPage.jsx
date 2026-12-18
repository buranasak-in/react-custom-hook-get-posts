import { useNavigate, useParams } from "react-router-dom";
import EditPostForm from "../components/EditPostForm";

function EditPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div>
      <h1>Edit Post Page</h1>

      <EditPostForm postId={id} />

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditPostPage;
