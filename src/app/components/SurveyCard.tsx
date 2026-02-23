import { MapPin, MessageSquare, Lightbulb, AlertCircle, User } from 'lucide-react';

export interface Survey {
  id: string;
  residence: 'inside' | 'outside';
  whyPolluted: string;
  problem: string;
  solution: string;
  timestamp: Date;
}

interface SurveyCardProps {
  survey: Survey;
}

export function SurveyCard({ survey }: SurveyCardProps) {
  const formattedDate = new Date(survey.timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all shadow-md hover:shadow-xl">
      {/* Header with Anonymous User */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-card-foreground">Anonymous User</span>
            </div>
            <span className="text-sm text-muted-foreground">{formattedDate}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
            {survey.residence === 'inside' ? 'Inside Ward' : 'Outside Ward'}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-start gap-2 mb-2">
            <MessageSquare className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-card-foreground mb-1">Why Polluted?</h3>
              <p className="text-muted-foreground leading-relaxed">{survey.whyPolluted}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-card-foreground mb-1">Main Problem</h3>
              <p className="text-muted-foreground leading-relaxed">{survey.problem}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-card-foreground mb-1">Proposed Solution</h3>
              <p className="text-muted-foreground leading-relaxed">{survey.solution}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}