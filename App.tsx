import React, { useState, useMemo } from 'react';
import InputField from './components/InputField';
import StatCard from './components/StatCard';

const KillsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.25 4.75a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-2.19l-4.72 4.72a.75.75 0 11-1.06-1.06l4.72-4.72h-2.19a.75.75 0 010-1.5h3.5a.75.75 0 01.75.75zm-6.5 8a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-2.19l-4.72 4.72a.75.75 0 11-1.06-1.06l4.72-4.72H4.75a.75.75 0 010-1.5h3.5a.75.75 0 01.75.75zM19.25 12a.75.75 0 00-1.5 0v2.19l-4.72-4.72a.75.75 0 10-1.06 1.06l4.72 4.72h-2.19a.75.75 0 000 1.5h3.5a.75.75 0 00.75-.75v-3.5a.75.75 0 00-.75-.75z" />
  </svg>
);

const DeathsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a3.5 3.5 0 00-3.5 3.5v2.25a.75.75 0 001.5 0V5.5A2 2 0 0112 3.5a2 2 0 012 2V12a2 2 0 01-2 2h-1.5a.75.75 0 000 1.5H12a3.5 3.5 0 003.5-3.5V5.5A3.5 3.5 0 0012 2zm-4.25 10.75a.75.75 0 01.75-.75h7a.75.75 0 010 1.5h-7a.75.75 0 01-.75-.75zm.75 3a.75.75 0 000 1.5h7a.75.75 0 000-1.5h-7zm0 3.75a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5z" />
  </svg>
);

const PercentageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const TargetIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.5 13.5h3m-3-3h6m-6-3h9m-9-3h12m-12 12h12m-12 3h9m-9 3h6m3-15l-3 3m3 0l-3-3m0 12l3 3m-3 0l3-3" />
    </svg>
);

const App: React.FC = () => {
  const [kills, setKills] = useState<string>('');
  const [deaths, setDeaths] = useState<string>('');

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) { // Only allow digits
      setter(value);
    }
  };

  const { kdPercentageDisplay, killsNeededDisplay, killsNeededDescription } = useMemo(() => {
    const numKills = parseInt(kills, 10) || 0;
    const numDeaths = parseInt(deaths, 10) || 0;

    const total = numKills + numDeaths;
    if (total === 0) {
      return {
        kdPercentageDisplay: '0.00%',
        killsNeededDisplay: '1',
        killsNeededDescription: 'To reach 100.00% KD',
      };
    }

    const currentKdRatio = numKills / total;
    const currentKdPercentage = currentKdRatio * 100;

    if (currentKdPercentage >= 99.995) {
      return {
        kdPercentageDisplay: '100.00%',
        killsNeededDisplay: 'MAX',
        killsNeededDescription: 'You are at the top!',
      };
    }

    const targetKdPercentage = Math.floor(currentKdPercentage) + 1;
    const targetRatio = targetKdPercentage / 100;

    let needed = (targetRatio * numDeaths) / (1 - targetRatio) - numKills;

    const finalKillsNeeded = Math.max(1, Math.ceil(needed));

    return {
      kdPercentageDisplay: `${currentKdPercentage.toFixed(2)}%`,
      killsNeededDisplay: finalKillsNeeded.toLocaleString(),
      killsNeededDescription: `Kills to reach ${targetKdPercentage}.00% KD`,
    };
  }, [kills, deaths]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 selection:bg-indigo-500/30">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500">
            IIPRONICE
          </h1>
          <p className="mt-2 text-lg text-gray-400">KD Performance Calculator</p>
        </header>

        <main className="space-y-8">
          <div className="bg-gray-800/20 p-6 sm:p-8 rounded-2xl border border-gray-700 shadow-2xl shadow-indigo-900/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <InputField
                id="kills"
                label="Total Kills"
                value={kills}
                onChange={handleInputChange(setKills)}
                icon={<KillsIcon />}
              />
              <InputField
                id="deaths"
                label="Total Deaths"
                value={deaths}
                onChange={handleInputChange(setDeaths)}
                icon={<DeathsIcon />}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <StatCard
              title="Current KD Ratio"
              value={kdPercentageDisplay}
              description="Your kill-to-total ratio."
              icon={<PercentageIcon />}
            />
            <StatCard
              title="Next Level"
              value={killsNeededDisplay}
              description={killsNeededDescription}
              icon={<TargetIcon />}
            />
          </div>
        </main>
      </div>
       <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>Built for gamers. Achieve your next rank.</p>
      </footer>
    </div>
  );
};

export default App;