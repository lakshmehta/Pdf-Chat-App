import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const Wrapper = styled.div`
  margin-top: 2rem;
  width: 100%;
  max-width: 400px;
`;

export const Circle = styled.div`
  border: 3px solid #e9d5ff;
  border-top: 3px solid #a855f7;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${spin} 1s linear infinite;
`;

export const Text = styled.span`
  color: #7c3aed;
  font-size: 1rem;
  font-weight: 500;
`;

export const Percentage = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #7c3aed;
`;

export const BarWrapper = styled.div`
  height: 6px;
  width: 100%;
  background-color: #e9d5ff;
  border-radius: 4px;
  margin-top: 10px;
`;

export const Progress = styled.div`
  height: 100%;
  background-color: #a855f7;
  border-radius: 4px;
  transition: width 0.3s ease-in-out;
`;
