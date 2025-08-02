import styled from "styled-components";

export const PdfWrapper = styled.div`
  flex: 2;
  padding: 1rem;
  background-color: #ffffff;
  overflow-y: auto;
  height: 100vh;

  /* Scroll customization (optional) */
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 4px;
  }
`;
