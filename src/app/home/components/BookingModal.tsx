'use client';
import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SessionType = 'week' | 'saturday' | 'holiday';

interface SessionOption {
  id: SessionType;
  label: string;
  sublabel: string;
  price: string;
  icon: string;
}

const sessionOptions: SessionOption[] = [
  {
    id: 'week',
    label: 'Week-Long Camp',
    sublabel: 'Mon–Fri, 9am–3pm',
    price: '$385 / week',
    icon: 'SunIcon',
  },
  {
    id: 'saturday',
    label: 'Drop-In Saturday',
    sublabel: 'Any Saturday, 10am–1pm',
    price: '$65 / session',
    icon: 'SparklesIcon',
  },
  {
    id: 'holiday',
    label: 'Holiday Workshop',
    sublabel: 'Full-day seasonal special',
    price: '$95 / day',
    icon: 'StarIcon',
  },
];

// Calendar data — weeks of summer 2026
interface WeekSlot {
  label: string;
  dates: string;
  spotsLeft: number;
  total: number;
}

const weekSlots: WeekSlot[] = [
  { label: 'Session 1', dates: 'Jun 15 – Jun 19', spotsLeft: 4, total: 16 },
  { label: 'Session 2', dates: 'Jun 22 – Jun 26', spotsLeft: 2, total: 16 },
  { label: 'Session 3', dates: 'Jun 29 – Jul 3', spotsLeft: 0, total: 16 },
  { label: 'Session 4', dates: 'Jul 7 – Jul 11', spotsLeft: 9, total: 16 },
  { label: 'Session 5', dates: 'Jul 14 – Jul 18', spotsLeft: 11, total: 16 },
  { label: 'Session 6', dates: 'Jul 21 – Jul 25', spotsLeft: 5, total: 16 },
  { label: 'Session 7', dates: 'Jul 28 – Aug 1', spotsLeft: 0, total: 16 },
  { label: 'Session 8', dates: 'Aug 4 – Aug 8', spotsLeft: 14, total: 16 },
];

const saturdaySlots = [
  { dates: 'Jun 14', spotsLeft: 8 },
  { dates: 'Jun 21', spotsLeft: 3 },
  { dates: 'Jun 28', spotsLeft: 0 },
  { dates: 'Jul 12', spotsLeft: 10 },
  { dates: 'Jul 19', spotsLeft: 6 },
  { dates: 'Aug 2', spotsLeft: 12 },
];

const holidaySlots = [
  { dates: 'Jul 4 (Independence Day)', spotsLeft: 0 },
  { dates: 'Aug 29 (Back-to-School Eve)', spotsLeft: 7 },
  { dates: 'Sep 1 (Labor Day)', spotsLeft: 4 },
];

type Step = 'type' | 'date' | 'info' | 'confirm';

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>('type');
  const [sessionType, setSessionType] = useState<SessionType>('week');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep('type');
        setSelectedDate('');
        setChildName('');
        setChildAge('');
        setParentName('');
        setParentEmail('');
        setSubmitted(false);
      }, 300);
    }
  }, [isOpen]);

  const currentSlots =
    sessionType === 'week'
      ? weekSlots
      : sessionType === 'saturday'
      ? saturdaySlots
      : holidaySlots;

  const currentOption = sessionOptions.find((o) => o.id === sessionType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const stepTitles: Record<Step, string> = {
    type: 'Choose your session',
    date: 'Pick your dates',
    info: "Tell us about your child",
    confirm: 'Almost there!',
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel">
        {/* Header */}
        <div
          className="flex items-center justify-between px-7 pt-7 pb-5"
          style={{ borderBottom: '1px solid #EDD9B4' }}
        >
          <div>
            <p className="text-xs text-blackberry/40 uppercase tracking-widest font-medium mb-1">
              {step === 'type' ? '1 of 3' : step === 'date' ? '2 of 3' : '3 of 3'}
            </p>
            <h3 className="font-display text-2xl text-blackberry">{stepTitles[step]}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-blackberry/40 hover:bg-linen hover:text-blackberry transition-all"
          >
            <Icon name="XMarkIcon" size={20} variant="outline" />
          </button>
        </div>

        <div className="px-7 py-6">
          {submitted ? (
            <div className="text-center py-8">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: 'rgba(74,103,65,0.12)' }}
              >
                <Icon name="CheckIcon" size={32} variant="outline" className="text-fern" />
              </div>
              <h4 className="font-display text-2xl text-blackberry mb-2">Spot saved!</h4>
              <p className="text-blackberry/60 text-sm leading-relaxed">
                We've reserved a spot for <strong>{childName}</strong>. Check your email at{' '}
                <strong>{parentEmail}</strong> for confirmation and what to bring.
              </p>
              <button onClick={onClose} className="btn-primary mt-6 px-8 py-3 text-sm">
                Back to the page
              </button>
            </div>
          ) : (
            <>
              {/* Step 1: Session Type */}
              {step === 'type' && (
                <div className="space-y-3">
                  {sessionOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSessionType(option.id)}
                      className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${
                        sessionType === option.id
                          ? 'border-fern bg-fern/5' :'border-linen-dark bg-cream hover:border-sage'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: sessionType === option.id ? 'rgba(74,103,65,0.12)' : '#F5ECD7',
                        }}
                      >
                        <Icon
                          name={option.icon as any}
                          size={18}
                          variant="outline"
                          className={sessionType === option.id ? 'text-fern' : 'text-blackberry/50'}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-blackberry text-sm">{option.label}</p>
                        <p className="text-xs text-blackberry/50 mt-0.5">{option.sublabel}</p>
                      </div>
                      <span className="text-sm font-medium text-fern">{option.price}</span>
                    </button>
                  ))}

                  <button
                    onClick={() => setStep('date')}
                    className="btn-primary w-full py-3.5 text-sm mt-2"
                  >
                    Continue →
                  </button>
                </div>
              )}

              {/* Step 2: Date Selection */}
              {step === 'date' && (
                <div>
                  <p className="text-sm text-blackberry/50 mb-4">
                    {currentOption?.label} · {currentOption?.price}
                  </p>

                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {(currentSlots as any[]).map((slot, i) => {
                      const isFull = slot.spotsLeft === 0;
                      const isScarce = slot.spotsLeft > 0 && slot.spotsLeft <= 4;
                      const dateLabel = slot.dates;
                      const isSelected = selectedDate === dateLabel;

                      return (
                        <button
                          key={i}
                          disabled={isFull}
                          onClick={() => setSelectedDate(dateLabel)}
                          className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                            isFull
                              ? 'border-linen-dark bg-linen/50 opacity-50 cursor-not-allowed'
                              : isSelected
                              ? 'border-fern bg-fern/8' :'border-linen-dark bg-cream hover:border-sage cursor-pointer'
                          }`}
                        >
                          <div>
                            {'label' in slot && (
                              <p className="text-xs text-blackberry/40 uppercase tracking-wide mb-0.5">
                                {slot.label}
                              </p>
                            )}
                            <p className="text-sm font-medium text-blackberry">{slot.dates}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {isFull ? (
                              <span className="scarcity-badge">Full</span>
                            ) : isScarce ? (
                              <span className="scarcity-badge">
                                {slot.spotsLeft} left
                              </span>
                            ) : (
                              <span className="text-xs text-blackberry/40">
                                {slot.spotsLeft} spots
                              </span>
                            )}
                            {isSelected && (
                              <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-fern" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => setStep('type')}
                      className="btn-secondary px-5 py-3 text-sm flex-1"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => selectedDate && setStep('info')}
                      disabled={!selectedDate}
                      className="btn-primary px-5 py-3 text-sm flex-2 flex-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Child Info */}
              {step === 'info' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div
                    className="text-xs px-3 py-2 rounded-lg mb-4"
                    style={{ background: 'rgba(74,103,65,0.08)', color: '#4A6741' }}
                  >
                    {currentOption?.label} · {selectedDate}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-blackberry/60 mb-1.5">
                        Child's first name
                      </label>
                      <input
                        type="text"
                        required
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="e.g. Lily"
                        className="w-full px-4 py-3 rounded-xl border border-linen-dark bg-linen/40 text-blackberry text-sm placeholder-blackberry/30 focus:outline-none focus:border-fern transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blackberry/60 mb-1.5">
                        Age
                      </label>
                      <select
                        required
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-linen-dark bg-linen/40 text-blackberry text-sm focus:outline-none focus:border-fern transition-colors"
                      >
                        <option value="">Select</option>
                        {Array.from({ length: 10 }, (_, i) => i + 5).map((age) => (
                          <option key={age} value={age}>
                            {age} years old
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-blackberry/60 mb-1.5">
                      Your name
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Parent or guardian"
                      className="w-full px-4 py-3 rounded-xl border border-linen-dark bg-linen/40 text-blackberry text-sm placeholder-blackberry/30 focus:outline-none focus:border-fern transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-blackberry/60 mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="for confirmation"
                      className="w-full px-4 py-3 rounded-xl border border-linen-dark bg-linen/40 text-blackberry text-sm placeholder-blackberry/30 focus:outline-none focus:border-fern transition-colors"
                    />
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep('date')}
                      className="btn-secondary px-5 py-3 text-sm flex-1"
                    >
                      ← Back
                    </button>
                    <button type="submit" className="btn-primary px-5 py-3.5 text-sm flex-1">
                      Save Their Spot ✦
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}