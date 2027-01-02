import AcademyAuth from '../../components/AcademyAuth';

export const metadata = { title: '로그인 | 데뷰영어학원', robots: { index: false, follow: false }, referrer: 'no-referrer' as const };

export default function LoginPage() {
  return <AcademyAuth />;
}
