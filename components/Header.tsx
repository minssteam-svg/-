
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-5 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          수술 후 환자 상태 예측 AI
        </h1>
        <p className="text-center text-gray-400 mt-2">
          Gemini AI를 활용한 수술 후 환자 퇴원 결정 지원 시스템
        </p>
      </div>
    </header>
  );
};

export default Header;
