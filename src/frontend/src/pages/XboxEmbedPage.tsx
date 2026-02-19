import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function XboxEmbedPage() {
  return (
    <div className="w-full h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Xbox.com
        </h1>
      </div>

      <Alert className="border-primary/50 bg-primary/5">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary">Embedded Website</AlertTitle>
        <AlertDescription className="text-muted-foreground">
          This page displays Xbox.com in an embedded frame. Some features may be limited due to security restrictions.
        </AlertDescription>
      </Alert>

      <div className="flex-1 w-full rounded-xl overflow-hidden border-2 border-primary/20 shadow-2xl glow-primary">
        <iframe
          src="https://www.xbox.com"
          title="Xbox.com"
          className="w-full h-[calc(100vh-28rem)] min-h-[600px]"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-popups-to-escape-sandbox"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="lazy"
        />
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>
          If the content doesn't load, Xbox.com may be blocking iframe embedding.{' '}
          <a
            href="https://www.xbox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors font-medium underline"
          >
            Visit Xbox.com directly
          </a>
        </p>
      </div>
    </div>
  );
}
