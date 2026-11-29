import {useLocation, useNavigate} from "react-router";
import Likes from "../components/Likes.jsx";

const Single = () => {
  const {state} = useLocation();
  const item = state;
  const navigate = useNavigate();

  if (!item) {
    return <p>Select media file on home page</p>
  }

  return (
    <div className="flex flex-col items-center justify-center p-0">
      <button className="mb-0 w-[18vw] cursor-pointer self-start border-0 bg-[#EDEDFD] pt-5 text-left text-[20px] font-normal hover:font-bold" type="button" onClick={() => navigate(-1)}>← Go back</button>
      <h2 className="text-center text-[25px] text-[#5B1C37]">{item.title}</h2>
      <p className="text-[#BB9BB0]">{item.description}</p>
      <p className="text-[#BB9BB0]">Owner: {item.username}</p>
      <Likes mediaId={item.media_id} />

      {item.media_type.startsWith('image/') ? (
        <img className="rounded-[10px]" src={item.filename} alt={item.title} />
      ) : item.media_type.startsWith('video/') ? (
        <video className="rounded-[10px]" src={item.filename} controls />
      ) : null}
    </div>
  );
};

export default Single;
