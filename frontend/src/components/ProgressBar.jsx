import {
  Wrapper,
  Circle,
  Text,
  BarWrapper,
  Progress,
  Percentage
} from "./ProgressBar.style";

const ProgressBar = ({ progress }) => {
  return (
    <Wrapper>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Circle />
          <Text>Uploading PDF</Text>
        </div>
        <Percentage>{progress}%</Percentage>
      </div>

      <BarWrapper>
        <Progress style={{ width: `${progress}%` }} />
      </BarWrapper>
    </Wrapper>
  );
};

export default ProgressBar;
