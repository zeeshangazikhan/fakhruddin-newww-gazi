import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Fakhruddin - Not Found Page",
};

export default function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <h1>404 - Page Not Found</h1>
    </div>
  );
}