import React from 'react';
import MbtiTest from './Mbti/MbtiTest';

function App() {
  const handleNavigate = (page) => {
    if (page === 'simulator' || page === 'landing') {
      alert("MBTI 독립 버전입니다. 시뮬레이터는 Analyst Hub 바로가기를 통해 접속해주세요!");
    }
  };

  return (
    <div>
      <MbtiTest onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
