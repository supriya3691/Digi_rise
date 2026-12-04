import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-32 pb-20 px-4 text-center">
      <div className="max-w-md space-y-6">
        <span className="text-6xl font-extrabold text-gradient-primary">404</span>
        <h1 className="text-3xl font-extrabold text-brand-dark">Page Not Found</h1>
        <p className="text-brand-muted text-sm leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's get you back to growing your brand.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <Button to="/" variant="primary" size="md" icon={Home} iconPosition="left">
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary" size="md">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}
