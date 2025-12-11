import React, { useRef } from "react";

const ImageUploader = ({ onChange }) => {
  const fileInputRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result); // base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="mb-3">
      <input
        type="file"
        ref={fileInputRef}
        className="form-control"
        accept="image/*"
        onChange={handleFileChange}
      />
      {fileInputRef.current?.files[0] && (
        <img
          src={URL.createObjectURL(fileInputRef.current.files[0])}
          alt="preview"
          className="img-fluid rounded mt-2"
          style={{ maxHeight: "200px", objectFit: "cover" }} // 👈 resized
        />
      )}
    </div>
  );
};

export default ImageUploader;
