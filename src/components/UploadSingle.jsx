import axios from "axios";
import React, { useState } from "react";

export default function UploadSingle() {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Chọn nhiều file ảnh
  const handleChangeFile = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles(selectedFiles);

    // Tạo preview cho tất cả ảnh
    const previewList = selectedFiles.map((file) =>
      URL.createObjectURL(file)
    );
    setPreviews(previewList);
  };

  // Upload nhiều ảnh lên Cloudinary
  const handleUploadFile = async () => {
    if (files.length === 0) {
      alert("Vui lòng chọn ít nhất 1 ảnh");
      return;
    }

    setIsLoading(true);
    const uploadedUrls = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);
        formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

        const apiUrl = import.meta.env.VITE_API_CLOUD;
        const response = await axios.post(apiUrl, formData);

        uploadedUrls.push(response.data.url);
      }

      setImageUrls(uploadedUrls);
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setIsLoading(false);
      setPreviews([]); // clear preview sau khi upload
    }
  };

  return (
    <div>
      {isLoading && <div>Đang tải lên...</div>}

      {previews.length > 0 && (
        <>
          <h3>Hình ảnh xem trước:</h3>
          {previews.map((src, index) => (
            <img
              key={index}
              src={src}
              height={200}
              width={300}
              alt={`Ảnh xem trước ${index + 1}`}
            />
          ))}
        </>
      )}

      {imageUrls.length > 0 && (
        <>
          <h3>Hình ảnh sau khi upload:</h3>
          {imageUrls.map((src, index) => (
            <img
              key={index}
              src={src}
              height={200}
              width={300}
              alt={`Ảnh đã upload ${index + 1}`}
            />
          ))}
        </>
      )}

      <input type="file" multiple onChange={handleChangeFile} />
      <button onClick={handleUploadFile}>Upload</button>
    </div>
  );
}
