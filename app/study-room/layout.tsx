import type { ReactNode } from 'react';
import { pageInfo } from '../siteInfo';

export const metadata = pageInfo('/study-room');

export default function Layout({children}: {children: ReactNode}) {
  return children;
}
