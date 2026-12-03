import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Hotel Golden Lotus | A little golden in every gathering',description:'Discover comforting Indian flavours at Hotel Golden Lotus. Explore the menu and build your order.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
