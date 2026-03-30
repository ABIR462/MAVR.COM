import { motion, AnimatePresence } from 'framer-motion';
import { useOnboardingStore, TOTAL_STEPS } from '@/store/onboarding';
import { useAthleteStore } from '@/store/athlete';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import type { OnboardingData } from '@/types/athlete';
import Step1Identity from '@/components/onboarding/Step1Identity';
import Step2Body from '@/components/onboarding/Step2Body';
import Step3Goal from '@/components/onboarding/Step3Goal';
import Step4Training from '@/components/onboarding/Step4Training';
import Step5Recovery from '@/components/onboarding/Step5Recovery';
import Step6Nutrition from '@/components/onboarding/Step6Nutrition';
import Step7Event from '@/components/onboarding/Step7Event';
import Step8Profile from '@/components/onboarding/Step8Profile';

const stepComponents = [Step1Identity, Step2Body, Step3Goal, Step4Training, Step5Recovery, Step6Nutrition, Step7Event, Step8Profile];
const stepLabels = ['Identity', 'Body', 'Goal', 'Training', 'Recovery', 'Nutrition', 'Event', 'Profile'];

export default function Onboarding() {
  const { step, nextStep, prevStep, data } = useOnboardingStore();
  const completeOnboarding = useAthleteStore((s) => s.completeOnboarding);
  const navigate = useNavigate();
  const StepComponent = stepComponents[step - 1];

  const handleFinish = () => {
    completeOnboarding(data as OnboardingData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen mavr-gradient-bg flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between">
        <h1 className="font-display text-xl font-bold tracking-wider">
          <span className="text-primary">M</span>AVR
        </h1>
        <span className="text-muted-foreground text-sm font-display">Step {step} / {TOTAL_STEPS}</span>
      </header>

      {/* Progress bar */}
      <div className="px-6 mb-6">
        <div className="flex gap-1.5">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-secondary">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: i < step ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          ))}
        </div>
        <div className="hidden md:flex justify-between mt-2">
          {stepLabels.map((l, i) => (
            <span key={l} className={`text-xs font-display ${i < step ? 'text-primary' : 'text-muted-foreground'}`}>{l}</span>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 px-6 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-lg mx-auto"
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border px-6 py-4">
        <div className="max-w-lg mx-auto flex gap-3">
          {step > 1 && (
            <Button variant="mavr-outline" onClick={prevStep} className="flex-1">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          )}
          {step < TOTAL_STEPS ? (
            <Button variant="mavr" onClick={nextStep} className="flex-1">
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button variant="mavr" onClick={handleFinish} className="flex-1">
              Launch MAVR <Check className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
