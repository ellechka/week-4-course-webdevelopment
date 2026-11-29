import {useCallback, useEffect, useState} from "react";

const MEDIA_API_URL = import.meta.env.VITE_MEDIA_API;
const AUTH_API_URL = import.meta.env.VITE_AUTH_API;
const UPLOAD_SERVER_URL = import.meta.env.VITE_UPLOAD_SERVER;

const fetchData = async (url, options) => {
  const response = await fetch(url, options);
  const responseText = await response.text();
  const data = responseText ? JSON.parse(responseText) : null;

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }
  return data;
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(AUTH_API_URL + '/auth/login', fetchOptions);
    return loginResult;
  }

  return {postLogin};
}

const useUser = () => {
  const getUserByToken = useCallback(async (token) => {
    const fetchOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    return fetchData(`${AUTH_API_URL}/users/token`, fetchOptions);
  }, []);

  const postUser = async (userData) => {
    const fetchOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    };

    return fetchData(`${AUTH_API_URL}/users`, fetchOptions);
  };

  return {getUserByToken, postUser};
};

const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append("file", file);

    return fetchData(`${UPLOAD_SERVER_URL}/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  };

  return {postFile};
};

const useMedia = () => {

  const [mediaArray, setMediaArray] = useState([]);
  const [error, setError] = useState('');

  const deleteMedia = async (mediaId, token) => {
    return fetchData(`${MEDIA_API_URL}/media/${mediaId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const modifyMedia = async (mediaId, mediaData, token) => {
    return fetchData(`${MEDIA_API_URL}/media/${mediaId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(mediaData),
    });
  };

  const postMedia = async (fileData, inputs, token, file) => {
    const uploadedFile = fileData.data ?? fileData;
    if (!uploadedFile.filename) {
      throw new Error("File upload response did not contain a filename");
    }
    if (!file?.type || !Number.isFinite(file.size)) {
      throw new Error("The selected file is missing its type or size");
    }

    return fetchData(`${MEDIA_API_URL}/media`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: inputs.title,
        description: inputs.description,
        filename: uploadedFile.filename,
        media_type: file.type,
        filesize: file.size,
      }),
    });
  };

  useEffect(() => {
    const loadMedia = async () => {
      try {
        const mediaResponse = await fetch(`${MEDIA_API_URL}/media`);
        if (!mediaResponse.ok) {
          throw new Error('Not possible to upload the media');
        }

        const media = await mediaResponse.json();

        const mediaWithUsers = await Promise.all(
          media.map(async (item) => {
            const userResponse = await fetch(
              `${AUTH_API_URL}/users/${item.user_id}`,
            );
            if (!userResponse.ok) {
              throw new Error(`Not possible to upload the user ${item}`);
            }

            const user = await userResponse.json();
            return { ...item, username: user.username };
          }),
        );

        setMediaArray(mediaWithUsers);
      } catch (error) {
        setError(error.message);
      }
    };
    loadMedia();
  }, []);

  return {mediaArray, error, postMedia, deleteMedia, modifyMedia};
};

const useLike = () => {
  const postLike = useCallback(async (mediaId, token) => {
    return fetchData(`${MEDIA_API_URL}/likes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({media_id: mediaId}),
    });
  }, []);

  const deleteLike = useCallback(async (likeId, token) => {
    return fetchData(`${MEDIA_API_URL}/likes/${likeId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }, []);

  const getLikeCountByMediaId = useCallback(async (mediaId) => {
    try {
      return await fetchData(`${MEDIA_API_URL}/likes/count/${mediaId}`);
    } catch (error) {
      if (error.message === "No likes found") {
        return {count: 0};
      }
      throw error;
    }
  }, []);

  const getLikeByUser = useCallback(async (mediaId, token) => {
    try {
      return await fetchData(`${MEDIA_API_URL}/likes/bymedia/user/${mediaId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      if (error.message === "Like not found") {
        return null;
      }
      throw error;
    }
  }, []);

  return {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser};
};

export { useMedia, useAuthentication, useUser, useFile, useLike };
