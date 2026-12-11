import AuthPage from "../AuthPage";

export const metadata = {
  title: "Admin Registration | H & C Limited",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <AuthPage mode="register" />;
}
