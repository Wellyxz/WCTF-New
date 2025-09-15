import React, { useState } from 'react';

const ChallengeModal = ({ challenge, onClose, onSubmitFlag }) => {
  const [flag, setFlag] = useState('');
  const [notification, setNotification] = useState('');

  const handleSubmit = async () => {
    const result = await onSubmitFlag(challenge.id, flag);
    setNotification(result.message);
    
    if (result.status === 'success') {
      setFlag('');
    }
  };

  const notificationColor = notification.startsWith('✅') ? 'text-[#00ffcc]' : 'text-[#ff0077]';

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#121212] border border-[#ff0077] rounded-lg shadow-xl p-8 max-w-lg w-full [box-shadow:_0_0_15px_#ff0077]">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-[#eaeaea] text-2xl hover:text-[#00ffcc] transition-colors">&times;</button>
        </div>
        <h3 className="text-2xl font-bold mb-4 text-[#00ffcc] [text-shadow:_0_0_8px_#00ffcc]">{challenge.title}</h3>
        <div className="text-[#eaeaea] mb-4 overflow-y-auto max-h-64" dangerouslySetInnerHTML={{ __html: challenge.description || "Deskripsi tidak tersedia." }}></div>
        {challenge.download_url && (
          <a 
            href={challenge.download_url} 
            download 
            className="w-40 py-3 mb-4 bg-[#00ffcc] rounded-full font-bold text-black hover:bg-[#ff0077] hover:text-[#eaeaea] transition-colors transform hover:scale-105 text-center block"
          >
            Download File
          </a>
        )}
        <input
          type="text"
          placeholder="Masukkan flag di sini..."
          value={flag}
          onChange={(e) => setFlag(e.target.value)}
          className="w-full p-3 rounded-md bg-[#0a0a0a] text-[#eaeaea] placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#00ffcc] focus:border-transparent transition-colors border border-[#eaeaea]/30"
        />
        <button 
          onClick={handleSubmit}
          className="w-full py-3 mt-4 bg-[#ff0077] rounded-full font-bold text-[#eaeaea] hover:bg-[#00ffcc] hover:text-black transition-colors transform hover:scale-105"
        >
          Submit Flag
        </button>
        {notification && <div className={`mt-4 font-bold text-center ${notificationColor}`}>{notification}</div>}
      </div>
    </div>
  );
};

export default ChallengeModal;
