import PomodoroTimer from '@/components/PomodoroTimer';

export default function PhysicsTimer() {
  return (
    <PomodoroTimer
      theme="physics"
      backgroundColor="bg-gradient-to-br from-blue-950 via-indigo-900 to-black"
      accentColor="text-yellow-400"
      buttonColor="bg-yellow-600"
      textColor="text-white"
      icon="⚛️"
      title="PHYSICS MODE"
    />
  );
}
