import PomodoroTimer from '@/components/PomodoroTimer';

export default function AstronautTimer() {
  return (
    <PomodoroTimer
      theme="astronaut"
      backgroundColor="bg-gradient-to-br from-indigo-950 via-purple-900 to-black"
      accentColor="text-cyan-400"
      buttonColor="bg-cyan-600"
      textColor="text-white"
      icon="🚀"
      title="ASTRONAUT MODE"
    />
  );
}
