import axios from "axios";
import React, { useState } from "react";

export default function UploadMultiple() {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChangeInput = (e) => {
    const fileList = Array.from(e.target.files);
    setFiles(fileList);

    // Tạo preview cho tất cả ảnh
    const previewsList = fileList.map((file) => URL.createObjectURL(file));
    setPreviews(previewsList);
  };

  const handleUploadFiles = async () => {
    if (files.length === 0) {
      alert("Vui lòng chọn ít nhất 1 hình ảnh");
      return;
    }

    try {
      setIsLoading(true);
      const uploadedUrls = [];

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
      setPreviews([]); // xóa preview sau khi upload
    }
  };

  return (
    <div>
      {isLoading && <div>Đang tải lên...</div>}

      {previews.length > 0 && (
        <>
          <h3>Danh sách hình ảnh xem trước</h3>
          {previews.map((src, index) => (
            <img key={index} src={src} width={200} height={150} alt={`Xem trước ${index + 1}`} />
          ))}
        </>
      )}

      {imageUrls.length > 0 && (
        <>
          <h3>Danh sách hình ảnh sau khi upload</h3>
          {imageUrls.map((src, index) => (
            <img key={index} src={src} width={200} height={150} alt={`Ảnh ${index + 1}`} />
          ))}
        </>
      )}

      <input type="file" multiple onChange={handleChangeInput} />
      <button onClick={handleUploadFiles}>Upload</button>
    </div>
  );
}
