import React from 'react';

const ChallengeCard = ({ challenge, isSolved, onClick }) => {
  return (
    <div
      className={`bg-black/50 backdrop-blur-sm border border-black/50 rounded-lg p-6 shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-in-out transform hover:scale-105 
        ${isSolved 
          ? 'border-[#00ffcc] [box-shadow:_0_0_15px_#00ffcc]' 
          : 'hover:border-[#ff0077] hover:[box-shadow:_0_0_15px_#ff0077]'
        }`}
    >
      <h4 className="text-xl font-bold mb-2 text-[#eaeaea]">{challenge.title}</h4>
      <p className="text-[#00ffcc] text-md font-semibold [text-shadow:_0_0_5px_#00ffcc]">Poin: {challenge.points}</p>
      <button 
        onClick={() => onClick(challenge.id)}
        className="mt-4 py-2 px-6 rounded-full bg-[#ff0077] text-white font-bold hover:bg-[#00ffcc] hover:text-black transition-colors duration-300 transform hover:scale-110"
      >
        {isSolved ? 'Selesai' : 'Kerjakan'}
      </button>
    </div>
  );
};

export default ChallengeCard;
