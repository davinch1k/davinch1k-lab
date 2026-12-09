import './globals.scss';

export const metadata = {
  title: 'Dmytro Prysukha · Software Engineer',
  description: 'Dmytro Prysukha’s software engineering portfolio and catalog of full-stack projects.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
