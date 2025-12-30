import PomodoroTimer from '@/components/PomodoroTimer';

export default function RunnerTimer() {
  return (
    <PomodoroTimer
      theme="runner"
      backgroundColor="bg-gradient-to-br from-green-950 via-emerald-900 to-black"
      accentColor="text-lime-400"
      buttonColor="bg-lime-600"
      textColor="text-white"
      icon="🏃"
      title="RUNNER MODE"
    />
  );
}
