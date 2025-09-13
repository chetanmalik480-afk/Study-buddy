import { useLanguageStore } from "@/stores/language-store";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const LoadingSpinner = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="animate-spin text-primary"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export default function LoadingScreen() {
  const { text } = useLanguageStore();
  return (
    <div className="flex flex-col items-center justify-center p-8 md:p-12">
      <LoadingSpinner />
      <h2 className="font-headline text-4xl text-accent mt-6">{text.loading}</h2>
      <p className="text-lg text-muted-foreground text-center mt-2">
        {text.loadingDescription}
      </p>
    </div>
  );
}
