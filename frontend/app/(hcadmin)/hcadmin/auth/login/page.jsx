import AuthPage from "../AuthPage";

export const metadata = {
  title: "Admin Login | H & C Limited",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
