import { useRef, useState } from "react";
import {
  Container,
  Card,
  IconWrapper,
  UploadText,
  SubText,
  HiddenInput,
} from "../components/UploadCard.style";
import { FiUploadCloud } from "react-icons/fi";
import axios from "axios";
import ProgressBar from "./ProgressBar";
import { useNavigate } from "react-router-dom";


const UploadCard = () => {
  const inputRef = useRef();
  const navigate = useNavigate();

  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      alert("Only PDF files are allowed");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsUploading(true);
      const res = await axios.post("http://localhost:8080/upload", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });
      const uploadedFile = res.data.filename;
      navigate(`/view/${uploadedFile}`); 
    } catch (err) {
      console.error(err);
      alert("❌ Upload failed");
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };
  return (
    <Container>
      {isUploading ? (
      <ProgressBar progress={progress} />
    ) : (
      <Card onClick={() => inputRef.current.click()}>
        <IconWrapper>
          <FiUploadCloud size={40} color="#a78bfa" />
        </IconWrapper>
        <UploadText>Upload PDF to start chatting</UploadText>
        <SubText>Click or drag and drop your file here</SubText>
        <HiddenInput
          ref={inputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
        />
      </Card>
    )}
    </Container>
  );
};
export default UploadCard;
