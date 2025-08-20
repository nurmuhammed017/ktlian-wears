'use client';

interface Step {
  id: string;
  title: string;
  description: string;
}

interface CheckoutStepProps {
  step: Step;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

export default function CheckoutStep({ 
  step, 
  index, 
  isActive, 
  isCompleted, 
  onClick 
}: CheckoutStepProps) {
  return (
    <div className="flex items-center">
      {/* Step Circle */}
      <button
        type="button"
        onClick={onClick}
        className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
          isCompleted
            ? 'bg-green-500 border-green-500 text-white'
            : isActive
            ? 'bg-purple-600 border-purple-600 text-white'
            : 'bg-white border-gray-300 text-gray-500 hover:border-purple-300'
        }`}
      >
        {isCompleted ? (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <span className="text-sm font-medium">{index + 1}</span>
        )}
      </button>

      {/* Step Title */}
      <div className="ml-3">
        <h3
          className={`text-sm font-medium ${
            isActive ? 'text-purple-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
          }`}
        >
          {step.title}
        </h3>
        <p className="text-xs text-gray-400">{step.description}</p>
      </div>

      {/* Connector Line */}
      {index < 3 && (
        <div className="flex-1 h-px bg-gray-300 mx-4" />
      )}
    </div>
  );
}
