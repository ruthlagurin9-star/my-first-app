"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProjectsError({
  error,
  reset: retry,
}: ErrorProps) {
  return (
    <div>
      <h1>Something Went Wrong!</h1>

      <p>{error.message}</p>

      <button onClick={retry}>
        Try Again
      </button>
    </div>
  );
}
