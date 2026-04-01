import { useState } from "react";

const ImageUpload = ({ setFile }) => {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    setFile(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />
      {preview && <img src={preview} alt="preview" style={{ width: "200px", marginTop: "10px" }} />}
    </div>
  );
};

export default ImageUpload;