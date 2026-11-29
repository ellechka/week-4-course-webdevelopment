import {useEffect, useState} from "react";
import {useLike} from "../hooks/apiHooks.js";
import {useUserContext} from "../hooks/contextHooks.js";

const Likes = ({mediaId}) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} = useLike();
  const {user} = useUserContext();

  useEffect(() => {
    let isCurrent = true;

    const loadLikes = async () => {
      setError("");

      try {
        const countResult = await getLikeCountByMediaId(mediaId);
        if (isCurrent) {
          setLikeCount(countResult.count);
        }

        if (user) {
          const userLikeResult = await getLikeByUser(
            mediaId,
            localStorage.getItem("token"),
          );
          if (isCurrent) {
            setUserLike(userLikeResult);
          }
        } else if (isCurrent) {
          setUserLike(null);
        }
      } catch (loadError) {
        if (isCurrent) {
          setError(loadError.message);
        }
      }
    };

    loadLikes();
    return () => {
      isCurrent = false;
    };
  }, [getLikeByUser, getLikeCountByMediaId, mediaId, user]);

  const handleLike = async () => {
    if (!user || isSubmitting) {
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please sign in to like this media.");
      }

      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        await postLike(mediaId, token);
        const newUserLike = await getLikeByUser(mediaId, token);
        setUserLike(newUserLike);
      }

      const countResult = await getLikeCountByMediaId(mediaId);
      setLikeCount(countResult.count);
    } catch (likeError) {
      setError(likeError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button
        className="inline-flex disabled:cursor-not-allowed items-center gap-2 rounded-lg bg-[#576490] px-3 py-2 text-white hover:bg-[#454F73] disabled:opacity-70"
        type="button"
        onClick={handleLike}
        disabled={!user || isSubmitting}
        aria-pressed={Boolean(userLike)}
        aria-label={`${userLike ? "Unlike" : "Like"} this media. ${likeCount} likes`}
      >
        <svg
          aria-hidden="true"
          className={`h-5 w-5 ${userLike ? "fill-red-400" : "fill-none"}`}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
          />
        </svg>
        <span>{userLike ? "Liked" : "Like"}</span>
        <span aria-live="polite">{likeCount}</span>
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
};

export default Likes;
