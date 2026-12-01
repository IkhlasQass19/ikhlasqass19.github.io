import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ikhlasqass19.github.io'),
  title: 'Ikhlas Qassimi — Backend Engineering & Applied AI',
  description: 'Ikhlas Qassimi is an Application Software Engineer II at Oracle in Casablanca. Explore her engineering work, applied AI projects and measured results.',
  alternates:{canonical:'/'},
  openGraph: {url:'/',type:'website',title:'Ikhlas Qassimi — Engineering Portfolio',description:'Backend engineering, applied AI and the experiments behind the work.',images:[{url:'/social-preview.png',width:1200,height:630,alt:'Ikhlas Qassimi — backend engineering and applied AI.'}]},
  twitter: {card:'summary_large_image',title:'Ikhlas Qassimi — Engineering Portfolio',images:['/social-preview.png']},
  icons: {icon:'/mark.svg'}
};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#08090D'};
const initialTheme = "try{var t=localStorage.getItem('iq-theme')==='light'?'light':'dark';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}";
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:initialTheme}}/></head><body>{children}</body></html>;
}
