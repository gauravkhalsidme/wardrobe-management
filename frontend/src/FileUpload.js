import react, { useState } from "react";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [previewURL, setPreviewURL] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreviewURL(`/uploads/avatars/${selectedFile}`); //URL.createObjectURL(selectedFile));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return setMessage("Please select a file first.");

    const formData = new FormData();
    formData.append("myFile", file);

    try {
      const res = await fetch("/upload_1", { method: "POST", body: formData });
      const text = await res.text();
      setMessage(text);

      if (file.type.startsWith("image/")) {
        const filename = text.split(": ")[1];
        setPreviewURL(`/uploads/avatars/${filename}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Error uploading file.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Upload a File</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
      <div style={{ marginTop: "20px" }}>
        <p>{message}</p>
        {previewURL && (
          <img src={previewURL} alt="Uploaded" style={{ maxWidth: "100%" }} />
        )}
      </div>
    </div>
  );
}

export default FileUpload;
