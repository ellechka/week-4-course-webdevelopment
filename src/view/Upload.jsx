import {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router";
import useForm from "../hooks/formHooks.js";
import {useFile, useMedia} from "../hooks/apiHooks.js";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const previewUrlRef = useRef("");
  const navigate = useNavigate();
  const {postFile} = useFile();
  const {postMedia} = useMedia();
  const token = localStorage.getItem("token");

  const doUpload = async (inputs) => {
    setError("");

    try {
      if (!file || !token) {
        throw new Error("Choose a file and sign in before uploading.");
      }

      const fileData = await postFile(file, token);
      await postMedia(fileData, inputs, token, file);
      navigate("/");
    } catch (uploadError) {
      setError(uploadError.message);
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(doUpload, {
    title: "",
    description: "",
  });

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0] ?? null;
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    previewUrlRef.current = selectedFile ? URL.createObjectURL(selectedFile) : "";
    setPreviewUrl(previewUrlRef.current);
    setFile(selectedFile);
  };

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  return (
    <section className="mx-auto my-[clamp(2rem,8vh,5rem)] w-[min(100%_-_2rem,_40rem)] rounded-2xl border border-[#d7d4e8] bg-white p-[clamp(1.5rem,5vw,2.5rem)] shadow-[0_12px_32px_rgb(69_79_115_/_12%)]">
      <h1 className="mb-6 mt-0 text-center text-[1.75rem] text-[#5b1c37]">Upload</h1>
      <form className="grid gap-[1.1rem] [&>div]:grid [&>div]:gap-[0.45rem] [&_label]:text-[0.95rem] [&_label]:font-bold [&_label]:text-[#474977]" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            className="min-h-11 w-full rounded-lg border border-[#bbb8cf] bg-white px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            className="w-full resize-y rounded-lg border border-[#bbb8cf] px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            className="min-h-11 w-full rounded-lg border border-[#bbb8cf] bg-white px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            required
          />
        </div>
        <img
          className="mx-auto block max-h-64 w-[min(100%,_12.5rem)] rounded-lg object-contain"
          src={previewUrl || "https://placehold.co/200?text=Choose+image"}
          alt="Selected file preview"
          width="200"
        />
        {error && <p className="m-0 text-[#a3213c]" role="alert">{error}</p>}
        <button
          className="mt-1 min-h-11 cursor-pointer rounded-lg border-0 bg-[#576490] font-[inherit] font-bold text-white transition-colors duration-200 hover:bg-[#454f73] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[rgb(87_100_144_/_35%)]"
          type="submit"
          disabled={!file || inputs.title.trim().length <= 3}
        >
          Upload
        </button>
      </form>
    </section>
  );
};

export default Upload;
