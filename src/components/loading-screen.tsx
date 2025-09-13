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
  return (
    <Card className="flex flex-col items-center justify-center p-8 md:p-12 animate-in fade-in duration-500">
      <CardHeader className="items-center text-center">
        <LoadingSpinner />
        <CardTitle className="font-headline text-4xl text-accent mt-6">Analyzing Your Future...</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg text-muted-foreground text-center">
          Our AI is charting your course. Please wait a moment while we find the perfect career path for you.
        </p>
      </CardContent>
    </Card>
  );
}
