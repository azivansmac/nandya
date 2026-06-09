import { AppProvider } from '@/context/AppProvider';
import { AppShell } from '@/components/AppShell';

export default function Home() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
