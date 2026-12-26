import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center bg-ignite-black px-4 pb-20 pt-36 text-center text-white">
      <p className="font-display text-7xl font-extrabold text-gradient-ignite sm:text-9xl">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-ignite-muted sm:text-base">
        The page you are looking for may have moved or does not exist. Let’s take you back to Ignite Impact Initiative.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary" size="lg">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </div>
    </section>
  );
};
