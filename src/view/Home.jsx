import MediaRow from '../components/MediaRow.jsx';
import { useMedia } from '../hooks/apiHooks.js';
import {useNavigate} from "react-router";
import Single from "./Single.jsx";
import {useState} from "react";

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionError, setActionError] = useState("");
  const {mediaArray, error, deleteMedia, modifyMedia} = useMedia();
  const navigate = useNavigate();

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) {
      return;
    }

    setActionError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please sign in to delete media.");
      }

      await deleteMedia(item.media_id, token);
      navigate(0);
    } catch (deleteError) {
      setActionError(deleteError.message);
    }
  };

  const handleModify = async (item) => {
    const title = window.prompt("Update title:", item.title);
    if (title === null) {
      return;
    }

    const description = window.prompt("Update description:", item.description ?? "");
    if (description === null) {
      return;
    }

    if (title.trim().length < 3) {
      setActionError("Title must be at least 3 characters long.");
      return;
    }

    setActionError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please sign in to modify media.");
      }

      await modifyMedia(item.media_id, {
        title: title.trim(),
        description: description.trim(),
      }, token);
      navigate(0);
    } catch (modifyError) {
      setActionError(modifyError.message);
    }
  };

  return (
    <>
      {error && <p>{error}</p>}
      {actionError && <p role="alert">{actionError}</p>}
      <Single item={selectedItem} setSelectedItem={setSelectedItem} />
      <table className="w-full table-fixed border-collapse border-spacing-0">
        <tbody>
        {mediaArray.map((mediaItem) => (
          <MediaRow
            key={mediaItem.media_id}
            item={mediaItem}
            setSelectedItem={setSelectedItem}
            onModify={handleModify}
            onDelete={handleDelete}
          />
        ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;
