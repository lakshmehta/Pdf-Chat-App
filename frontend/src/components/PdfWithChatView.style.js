import styled from "styled-components";

export const ViewerContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
export const ChatPanelWrapper = styled.div`
  width: 50%;
  padding: 1rem;
  background-color: #f5f5f5;
  overflow-y: auto;
  border-right: 1px solid #ccc;

  @media (max-width: 768px) {
    width: 100%;
    height: 50vh;
    border-right: none;
    border-bottom: 1px solid #ccc;
  }
`;

export const PdfViewerWrapper = styled.div`
  width: 50%;
  padding: 1rem;
  overflow-y: auto;
  background-color: white;

  @media (max-width: 768px) {
    width: 100%;
    height: 50vh;
  }
`;