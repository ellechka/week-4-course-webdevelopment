import PropTypes from 'prop-types';
import {Link} from "react-router";
import {useUserContext} from "../hooks/contextHooks.js";

const MediaRow = ({item, onModify, onDelete}) => {
  const {user} = useUserContext();
  const canManage = Boolean(
    user && (
      user.role === "admin" ||
      (item.user_id != null && String(user.user_id) === String(item.user_id))
    ),
  );

  return (
      <tr className="[&_td]:border-b [&_td]:border-l [&_td]:border-black [&_td]:p-2.5 [&_td]:text-center [&_td]:text-[#474977] [&_img]:h-full [&_img]:w-full [&_img]:cursor-pointer [&_img]:rounded-xl">
        <td>
          <Link to="/single" state={item}>
            <img src={item.thumbnail} alt={item.title} />
          </Link>
        </td>
        <td>{item.title}</td>
        <td>{item.description}</td>
        <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
        <td>{item.filesize}</td>
        <td>{item.media_type}</td>
        <td>{item.username}</td>
        <td className="space-x-2">
          {canManage && (
            <>
              <button
                className="cursor-pointer rounded-lg bg-[#576490] px-3 py-2 text-white hover:bg-[#454F73]"
                type="button"
                onClick={() => onModify(item)}
              >
                Modify
              </button>
              <button
                className="cursor-pointer rounded-lg bg-[#576490] px-3 py-2 text-white hover:bg-[#454F73]"
                type="button"
                onClick={() => onDelete(item)}
              >
                Delete
              </button>
            </>
          )}
        </td>
      </tr>
  );
}

MediaRow.propTypes = {
  item: PropTypes.shape({
    media_id: PropTypes.number.isRequired,
    user_id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    thumbnail: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    created_at: PropTypes.string,
    filesize: PropTypes.number,
    media_type: PropTypes.string,
    username: PropTypes.string,
  }).isRequired,
  onModify: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default MediaRow;
