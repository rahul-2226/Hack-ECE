import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui';

/**
 * Fallback 404 page for unmatched routes.
 */
export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
      <Card className="text-center">
        <CardHeader>
          <p className="font-mono text-sm font-semibold text-[#0e61ba]">404</p>
          <CardTitle className="mt-2 text-2xl">Page not found</CardTitle>
          <CardDescription>
            The requested route does not exist in the hackathon portal.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-2 pb-6">
          <Link to="/login">
            <Button variant="primary" leftIcon={ArrowLeft}>
              Return to Login
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
