import styled from 'styled-components';

export const Container = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f6f8;
  padding: 2rem 1rem;
  box-sizing: border-box;
`;

export const Card = styled.div`
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  text-align: center;
  cursor: pointer;
  width: 100%;
  max-width: 400px;
  transition: 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
  }
`;

export const IconWrapper = styled.div`
  background-color: #f3e8ff;
  border-radius: 50%;
  padding: 1rem;
  margin-bottom: 1rem;
  display: inline-block;
`;

export const UploadText = styled.h2`
  font-size: 1rem;
  color: #111827;
  margin-bottom: 0.5rem;

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

export const SubText = styled.p`
  font-size: 0.875rem;
  color: #6b7280;

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

export const HiddenInput = styled.input`
  display: none;
`;
