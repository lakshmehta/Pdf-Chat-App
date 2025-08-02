import { useParams } from "react-router-dom";
import { useState } from "react";
import PdfViewer from "./PdfViewer";
import ChatPanel from "./ChatPanel";
import {
  ChatPanelWrapper,
  ViewerContainer,
  PdfViewerWrapper,
} from "./PdfWithChatView.style";

const PdfWithChatView = () => {
  const { fileName } = useParams();
  const actualFileName = fileName?.replace("file=", "");
  const [scrollToPageNum, setScrollToPageNum] = useState(null);


  const handleCitationClick = (pageNum) => {
    setScrollToPageNum(pageNum);
  };

  return (
    <ViewerContainer>
      <ChatPanelWrapper>
        <ChatPanel fileName={actualFileName} onCitationClick={handleCitationClick}/>
      </ChatPanelWrapper>
      <PdfViewerWrapper>
        <PdfViewer
          fileName={actualFileName}
          scrollToPageNum={scrollToPageNum}
        />
      </PdfViewerWrapper>
    </ViewerContainer>
  );
};

export default PdfWithChatView;
