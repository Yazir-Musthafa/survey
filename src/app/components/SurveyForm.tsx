import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface SurveyFormData {
  residence: 'inside' | 'outside';
  whyPolluted: string;
  problem: string;
  solution: string;
}

interface SurveyFormProps {
  onSubmit: (data: SurveyFormData) => Promise<void>;
}

export function SurveyForm({ onSubmit }: SurveyFormProps) {
  const [formData, setFormData] = useState<SurveyFormData>({
    residence: 'inside',
    whyPolluted: '',
    problem: '',
    solution: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.whyPolluted && formData.problem && formData.solution) {
      setIsSubmitting(true);
      try {
        await onSubmit(formData);
        setFormData({
          residence: 'inside',
          whyPolluted: '',
          problem: '',
          solution: '',
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 shadow-xl">
      <h2 className="mb-6 text-primary flex items-center gap-2">
        <span className="text-2xl">💧</span>
        Share Your Feedback
      </h2>
      
      <div className="space-y-6">
        {/* Residence Question */}
        <div>
          <label className="block mb-3 text-card-foreground">
            Are you from inside the ward or outside the ward?
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="residence"
                value="inside"
                checked={formData.residence === 'inside'}
                onChange={(e) => setFormData({ ...formData, residence: e.target.value as 'inside' | 'outside' })}
                className="w-4 h-4 text-primary border-border focus:ring-2 focus:ring-primary accent-primary cursor-pointer"
                disabled={isSubmitting}
              />
              <span className="group-hover:text-primary transition-colors">Inside Ward</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="residence"
                value="outside"
                checked={formData.residence === 'outside'}
                onChange={(e) => setFormData({ ...formData, residence: e.target.value as 'inside' | 'outside' })}
                className="w-4 h-4 text-primary border-border focus:ring-2 focus:ring-primary accent-primary cursor-pointer"
                disabled={isSubmitting}
              />
              <span className="group-hover:text-primary transition-colors">Outside Ward</span>
            </label>
          </div>
        </div>

        {/* Why Polluted */}
        <div>
          <label className="block mb-2 text-card-foreground">
            Why is the stream/canal polluted?
          </label>
          <textarea
            value={formData.whyPolluted}
            onChange={(e) => setFormData({ ...formData, whyPolluted: e.target.value })}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
            rows={3}
            placeholder="Share your observations..."
            required
            disabled={isSubmitting}
          />
        </div>

        {/* Problem */}
        <div>
          <label className="block mb-2 text-card-foreground">
            What's the main problem?
          </label>
          <textarea
            value={formData.problem}
            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
            rows={3}
            placeholder="Describe the problem..."
            required
            disabled={isSubmitting}
          />
        </div>

        {/* Solution */}
        <div>
          <label className="block mb-2 text-card-foreground">
            What can we do to change it?
          </label>
          <textarea
            value={formData.solution}
            onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
            rows={3}
            placeholder="Suggest your solutions..."
            required
            disabled={isSubmitting}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Submit Survey
            </>
          )}
        </button>
      </div>
    </form>
  );
}