import { Baloo_2, Kantumruy_Pro } from 'next/font/google';
import './design.css';
import { Providers } from '../components/Providers';
import Header from '../components/Headers';
import { Lobster_Two } from 'next/font/google';
import Footer from '../components/Footer';

const display = Lobster_Two({ subsets: ['latin'], weight: '700', variable: '--font-display' });
// then add `display.variable` to the className of <html> or <body>, next to your other font variables

const baloo = Baloo_2({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-baloo' });
const khmer = Kantumruy_Pro({ subsets: ['khmer'], weight: ['400', '600', '700'], variable: '--font-khmer' });

export const metadata = { title: 'Viral Khmer Slang' };

// Runs before paint so dark mode / language don't flash on load
const initScript = `try{var t=localStorage.getItem('theme');if(!t&&matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t)document.documentElement.dataset.theme=t;var l=localStorage.getItem('lang');if(l)document.documentElement.lang=l}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="km" className={`${baloo.variable} ${khmer.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
