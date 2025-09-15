import React, { useState, useEffect } from 'react';
import { supabase } from '../../api/supabaseClient';
import ChallengeCard from './ChallengeCard';
import ChallengeModal from './ChallengeModal';

const ChallengeList = () => {
  const [challenges, setChallenges] = useState([]);
  const [solvedChallenges, setSolvedChallenges] = useState({});
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js";
    script.onload = () => {
      if (window.particlesJS) {
        window.particlesJS("particles-js", {
          // Konfigurasi partikel yang disesuaikan
          "particles": {
            "number": { "value": 100, "density": { "enable": true, "value_area": 800 }},
            // Menggunakan warna-warna dari tema cyberpunk
            "color": { "value": ["#00ffcc", "#ff0077", "#f9f871"] },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5 },
            "size": { "value": 3 },
            "line_linked": {
              "enable": true,
              "distance": 150,
              // Menggunakan warna neon cyan untuk garis
              "color": "#00ffcc",
              "opacity": 0.4,
              "width": 1
            },
            "move": { "enable": true, "speed": 2 }
          },
          "interactivity": {
            "detect_on": "canvas",
            "events": {
              "onhover": { "enable": true, "mode": "grab" },
              "onclick": { "enable": false }
            },
            "modes": {
              "grab": { "distance": 140, "line_linked": { "opacity": 0.8 } }
            }
          },
          "retina_detect": true
        });
      }
    };
    document.body.appendChild(script);

    const fetchChallenges = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const userId = session.user.id;

      const { data: challengesData, error: challengesError } = await supabase
        .from('challenges')
        .select('*')
        .order('category')
        .order('points');

      const { data: solvedData, error: solvedError } = await supabase
        .from('solved_challenges')
        .select('challenge_id')
        .eq('user_id', userId);

      if (challengesError || solvedError) {
        console.error('Error fetching data:', challengesError || solvedError);
        return;
      }

      const solvedMap = solvedData.reduce((acc, current) => {
        acc[current.challenge_id] = true;
        return acc;
      }, {});

      setChallenges(challengesData);
      setSolvedChallenges(solvedMap);
    };

    fetchChallenges();

    return () => {
      // Clean up the script when the component unmounts
      document.body.removeChild(script);
    };
  }, []);

  const openModal = async (challengeId) => {
    const { data, error } = await supabase
      .from('challenges')
      .select('*')
      .eq('id', challengeId)
      .single();

    if (error) {
      console.error('Error fetching challenge details:', error);
      return;
    }
    setSelectedChallenge(data);
  };

  const closeModal = () => {
    setSelectedChallenge(null);
  };

  const submitFlag = async (challengeId, flag) => {
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session.user.id;

    const { data: challenge, error: challengeError } = await supabase
      .from('challenges')
      .select('flag, points')
      .eq('id', challengeId)
      .single();

    if (challengeError || flag !== challenge.flag) {
      return { status: 'error', message: '❌ Flag salah!' };
    }

    if (solvedChallenges[challengeId]) {
      return { status: 'error', message: '❌ Anda sudah menyelesaikan tantangan ini!' };
    }

    const { error: solvedError } = await supabase
      .from('solved_challenges')
      .insert([{ user_id: userId, challenge_id: challengeId }]);

    if (solvedError) {
      return { status: 'error', message: '❌ Terjadi kesalahan saat menyimpan data.' };
    }

    const { error: historyError } = await supabase
      .from('score_history')
      .insert([{ user_id: userId, challenge_id: challengeId, points_gained: challenge.points }]);

    if (historyError) {
      console.error('Error saving score history:', historyError);
      return { status: 'error', message: '❌ Gagal menyimpan riwayat skor.' };
    }

    const { data: userProfile, error: profileError } = await supabase
      .from('profiles')
      .select('score')
      .eq('id', userId)
      .single();
    
    if (profileError) {
      console.error('Error fetching user score:', profileError);
      return { status: 'error', message: '❌ Gagal memperbarui skor.' };
    }

    const { error: scoreError } = await supabase
      .from('profiles')
      .update({ score: userProfile.score + challenge.points })
      .eq('id', userId);

    if (scoreError) {
      console.error('Error updating score:', scoreError);
    }
    
    setSolvedChallenges({ ...solvedChallenges, [challengeId]: true });
    setTimeout(() => {
        closeModal();
        window.location.reload();
    }, 1500);

    return { status: 'success', message: '✅ Flag benar! Tantangan selesai.' };
  };

  const groupedChallenges = challenges.reduce((acc, challenge) => {
    acc[challenge.category] = acc[challenge.category] || [];
    acc[challenge.category].push(challenge);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#eaeaea] font-sans flex flex-col items-center relative">
      <div id="particles-js" className="absolute top-0 left-0 w-full h-full z-0"></div>
      <section className="container max-w-5xl mx-auto p-6 z-10">
        <h2 className="text-4xl font-bold text-center mb-8 text-[#00ffcc]">Challenge</h2>
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {Object.keys(groupedChallenges).map(category => (
            <a key={category} href={`#${category.replace(' ', '').toLowerCase()}`}
               className="py-2 px-4 rounded-full bg-black/50 text-[#eaeaea] text-sm hover:bg-[#00ffcc] hover:text-black font-bold transition-colors border border-black/50 hover:border-[#00ffcc]">
              {category}
            </a>
          ))}
        </div>
        
        {Object.keys(groupedChallenges).map(category => (
          <section key={category} className="mb-8">
            <h3 id={category.replace(' ', '').toLowerCase()} className="text-2xl font-semibold mb-4 text-center text-[#ff0077] [text-shadow:_0_0_8px_#ff0077,_0_0_20px_#ff0077]">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupedChallenges[category].map(challenge => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  isSolved={solvedChallenges[challenge.id]}
                  onClick={openModal}
                />
              ))}
            </div>
          </section>
        ))}
      </section>

      {selectedChallenge && (
        <ChallengeModal 
          challenge={selectedChallenge}
          onClose={closeModal}
          onSubmitFlag={submitFlag}
        />
      )}
    </div>
  );
};

export default ChallengeList;
