import { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SurveyForm } from './components/SurveyForm';
import { SurveyCard, Survey } from './components/SurveyCard';
import { Waves, TrendingUp, Loader2, AlertTriangle } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import streamImage1 from 'figma:asset/0dab15a335e312c021d8e498646c75cb7b35fd42.png';
import streamImage2 from 'figma:asset/2564c8c66c434ac3549976f8a9ce44e8964dde6b.png';

export default function App() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'surveys'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const surveysData: Survey[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          residence: data.residence,
          whyPolluted: data.whyPolluted,
          problem: data.problem,
          solution: data.solution,
          timestamp: data.timestamp?.toDate() || new Date(),
        };
      });
      setSurveys(surveysData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching surveys:', error);
      setLoading(false);
      toast.error('Failed to load surveys');
    });

    return () => unsubscribe();
  }, []);

  const handleSurveySubmit = async (data: { 
    residence: 'inside' | 'outside'; 
    whyPolluted: string; 
    problem: string; 
    solution: string 
  }) => {
    try {
      await addDoc(collection(db, 'surveys'), {
        ...data,
        timestamp: Timestamp.now(),
      });
      toast.success('Survey submitted successfully!');
    } catch (error) {
      console.error('Error adding survey:', error);
      toast.error('Failed to submit survey. Please try again.');
      throw error;
    }
  };

  const insideWardCount = surveys.filter(s => s.residence === 'inside').length;
  const outsideWardCount = surveys.filter(s => s.residence === 'outside').length;

  return (
    <div className="min-h-screen bg-background dark">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <Waves className="w-8 h-8 text-primary" />
            <h1 className="text-3xl md:text-4xl text-primary">Stream Pollution Survey</h1>
          </div>
          <p className="text-center text-muted-foreground mt-2">
            Help us understand and solve water pollution in our community
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Current Situation Alert Section */}
        <div className="bg-gradient-to-r from-amber-500/10 to-destructive/10 border border-amber-500/30 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl text-foreground">Current Situation</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            This is the current state of our stream. Your feedback is crucial to finding solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group overflow-hidden rounded-lg border border-border">
              <img 
                src={streamImage1} 
                alt="Current stream pollution situation - Evening view"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm">Thiruvananthapuram, Kerala, India</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg border border-border">
              <img 
                src={streamImage2} 
                alt="Current stream pollution situation - Day view"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm">Polluted water with visible contamination</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl text-primary mb-2">{surveys.length}</div>
            <div className="text-muted-foreground">Total Responses</div>
          </div>
          <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl text-primary mb-2">{insideWardCount}</div>
            <div className="text-muted-foreground">Inside Ward</div>
          </div>
          <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl text-primary mb-2">{outsideWardCount}</div>
            <div className="text-muted-foreground">Outside Ward</div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Survey Form - Sticky on larger screens */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <SurveyForm onSubmit={handleSurveySubmit} />
            </div>
          </div>

          {/* Survey Responses */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-2xl text-foreground">Community Feedback</h2>
            </div>
            
            {loading ? (
              <div className="bg-card border border-border rounded-xl p-12 text-center">
                <Loader2 className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
                <p className="text-muted-foreground">Loading surveys...</p>
              </div>
            ) : surveys.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-12 text-center">
                <Waves className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No surveys yet. Be the first to share your feedback!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {surveys.map((survey) => (
                  <SurveyCard key={survey.id} survey={survey} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Together, we can restore our waterways 💧</p>
        </div>
      </footer>
    </div>
  );
}