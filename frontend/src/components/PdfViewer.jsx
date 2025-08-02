import { useEffect, useState, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { PdfWrapper } from "./PdfViewer.style";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PdfViewer = ({ fileName, scrollToPageNum }) => {
  const [numPages, setNumPages] = useState(null);
  const [pdfUrl, setPdfUrl] = useState("");
  const pageRefs = useRef([]);

  useEffect(() => {
    if (fileName) {
      setPdfUrl(`http://localhost:8080/uploaded_pdfs/${fileName}`);
    }
  }, [fileName]);
  console.log(fileName);

  useEffect(() => {
    if (scrollToPageNum && pageRefs.current[scrollToPageNum - 1]) {
      pageRefs.current[scrollToPageNum - 1].scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [scrollToPageNum]);

    const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <PdfWrapper>
      {pdfUrl ? (
        <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess}>
          {Array.from(new Array(numPages), (el, index) => (
            <div
              key={`page_${index + 1}`}
              ref={(el) => (pageRefs.current[index] = el)}
              style={{ marginBottom: "20px" }}
            >
              <Page
                pageNumber={index + 1}
                width={600}
              />
            </div>
          ))}
        </Document>
      ) : (
        <p>Loading PDF...</p>
      )}
    </PdfWrapper>
  );
};

export default PdfViewer;
