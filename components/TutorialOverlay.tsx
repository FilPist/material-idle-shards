import React, { useEffect, useState, useRef } from 'react';
import { TutorialStep, TutorialStepConfig } from '../types';

interface TutorialOverlayProps {
    step: TutorialStep;
    onNext: () => void;
    onSkip: () => void;
    t: (key: string) => string;
}

const STEPS: Record<TutorialStep, Omit<TutorialStepConfig, 'id'>> = {
    [TutorialStep.WELCOME]: {
        titleKey: 'tutorial.welcome_title',
        descKey: 'tutorial.welcome_desc',
        position: 'center'
    },
    [TutorialStep.CLICK_SHARD]: {
        titleKey: 'tutorial.click_title',
        descKey: 'tutorial.click_desc',
        targetElementId: 'main-shard-clicker', // Needs to be added to MainDisplay
        position: 'left'
    },
    [TutorialStep.BUY_GENERATOR]: {
        titleKey: 'tutorial.buy_gen_title',
        descKey: 'tutorial.buy_gen_desc',
        targetElementId: 'generator-panel-tab', // Needs to be added/verified
        position: 'left'
    },
    [TutorialStep.BUY_UPGRADE]: {
        titleKey: 'tutorial.buy_upg_title',
        descKey: 'tutorial.buy_upg_desc',
        targetElementId: 'upgrade-panel-tab', // Needs to be added/verified
        position: 'left'
    },
    [TutorialStep.PRESTIGE_EXPLAIN]: {
        titleKey: 'tutorial.prestige_title',
        descKey: 'tutorial.prestige_desc',
        position: 'center'
    },
    [TutorialStep.LORE_UNLOCKED]: {
        titleKey: 'tutorial.lore_title',
        descKey: 'tutorial.lore_desc',
        targetElementId: 'lore-panel-tab',
        position: 'left'
    },
    [TutorialStep.PRESTIGE_READY]: {
        titleKey: 'tutorial.prestige_ready_title',
        descKey: 'tutorial.prestige_ready_desc',
        targetElementId: 'prestige-panel-tab',
        position: 'left'
    },
    [TutorialStep.BOSS_UNLOCKED]: {
        titleKey: 'tutorial.boss_title',
        descKey: 'tutorial.boss_desc',
        targetElementId: 'boss-summoner-area',
        position: 'top'
    },
    [TutorialStep.COMPLETED]: {
        titleKey: '',
        descKey: '',
        position: 'center'
    }
};

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ step, onNext, onSkip, t }) => {
    const config = STEPS[step];
    const [positionStyle, setPositionStyle] = useState<React.CSSProperties>({});

    // Safety check if step config is missing or tutorial is completed
    if (!config || step === TutorialStep.COMPLETED || step === undefined) return null;

    useEffect(() => {
        const updatePosition = () => {
            if (config.position === 'center') {
                setPositionStyle({
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)'
                });
                return;
            }

            if (config.targetElementId) {
                const element = document.getElementById(config.targetElementId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    const style: React.CSSProperties = {};

                    // Simple positioning logic - can be improved with a library like floating-ui but keeping it simple for now
                    if (config.position === 'left') {
                        style.top = rect.top + rect.height / 2;
                        style.left = rect.left - 320; // Width + gap
                        style.transform = 'translateY(-50%)';

                        // Flip if too far left
                        if (style.left < 20) {
                            style.left = rect.right + 20;
                        }
                    } else if (config.position === 'right') {
                        style.top = rect.top + rect.height / 2;
                        style.left = rect.right + 20;
                        style.transform = 'translateY(-50%)';
                    } else if (config.position === 'top') {
                        style.top = rect.top - 20;
                        style.left = rect.left + rect.width / 2;
                        style.transform = 'translate(-50%, -100%)';
                    } else if (config.position === 'bottom') {
                        style.top = rect.bottom + 20;
                        style.left = rect.left + rect.width / 2;
                        style.transform = 'translate(-50%, 0)';
                    }

                    setPositionStyle(style);
                } else {
                    // Fallback to center if element not found
                    setPositionStyle({
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)'
                    });
                }
            }
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        // Small delay to ensure DOM is ready
        setTimeout(updatePosition, 100);

        return () => window.removeEventListener('resize', updatePosition);
    }, [step, config?.targetElementId, config?.position]);

    const isLastStep = step === TutorialStep.PRESTIGE_EXPLAIN;

    return (
        <div className="fixed inset-0 z-[100] pointer-events-none">
            {/* Backdrop for center modals or to dim background */}
            {config.position === 'center' && (
                <div className="absolute inset-0 bg-black/40 pointer-events-auto backdrop-blur-sm" />
            )}

            <div
                className={`absolute pointer-events-auto bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl border border-violet-500/30 w-[300px] flex flex-col gap-4 animate-in fade-in zoom-in duration-300`}
                style={positionStyle}
            >
                <div>
                    <h3 className="text-xl font-bold text-violet-600 dark:text-violet-400 mb-2">{t(config.titleKey)}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{t(config.descKey)}</p>
                </div>

                <div className="flex justify-between items-center mt-2">
                    <button
                        onClick={onSkip}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-semibold px-2 py-1 rounded transition-colors"
                    >
                        {t('tutorial.skip')}
                    </button>
                    <button
                        onClick={onNext}
                        className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-transform active:scale-95 shadow-lg shadow-violet-500/20"
                    >
                        {isLastStep ? t('tutorial.finish') : t('tutorial.next')}
                    </button>
                </div>

                {/* Arrow (Visual only, simple implementation) */}
                {config.position !== 'center' && (
                    <div className="absolute w-4 h-4 bg-white dark:bg-slate-800 border-t border-l border-violet-500/30 transform rotate-45"
                        style={{
                            top: '50%',
                            right: config.position === 'left' ? '-9px' : 'auto',
                            left: config.position === 'right' ? '-9px' : 'auto',
                            bottom: config.position === 'top' ? '-9px' : 'auto', // Adjust accordingly
                            marginTop: '-8px'
                        }}
                    />
                )}
            </div>
        </div>
    );
};
