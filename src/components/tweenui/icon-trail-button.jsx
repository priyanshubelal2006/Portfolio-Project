
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*  Icon — custom stacked chevron glyph                                        */
/* -------------------------------------------------------------------------- */

const StackedChevronIcon = (props) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            {...props}
        >
            <path d="M8 5H10V7H8V5Z" />
            <path d="M11 8H13V10H11V8Z" />
            <path d="M14 11H16V13H14V11Z" />
            <path d="M11 14H13V16H11V14Z" />
            <path d="M8 17H10V19H8V17Z" />
        </svg>
    );
};

const EXPAND_MS = 340;
const PARK_MS = 260;

const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isButtonOn = (el) =>
    !el.matches('[disabled]') &&
    (el.matches(':focus-visible') || (canHover() && el.matches(':hover')));

/* -------------------------------------------------------------------------- */
/*  Button icon animation hook                                                 */
/* -------------------------------------------------------------------------- */

function useButtonIconSlide() {
    const [iconState, setIconState] = useState('idle');

    const dirRef = useRef(null);
    const timerRef = useRef(null);
    const stateRef = useRef('idle');
    const buttonRef = useRef(null);

    const clearTimer = useCallback(() => {
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const setState = useCallback((next) => {
        stateRef.current = next;
        setIconState(next);
    }, []);

    const wait = useCallback(
        (ms, fn) => {
            clearTimer();

            timerRef.current = window.setTimeout(() => {
                timerRef.current = null;
                fn();
            }, ms);
        },
        [clearTimer]
    );

    useEffect(() => {
        const btn = buttonRef.current;

        if (!btn) return;

        const step = () => {
            const on = isButtonOn(btn);

            if (prefersReducedMotion()) {
                clearTimer();
                setState(on ? 'park' : 'idle');
                return;
            }

            if (on) {
                if (stateRef.current === 'park') return;

                if (stateRef.current === 'idle') {
                    setState('expand');
                    dirRef.current = 'in';
                    wait(EXPAND_MS, step);
                    return;
                }

                if (dirRef.current === 'in' && timerRef.current) return;

                clearTimer();
                setState('park');
                dirRef.current = 'in';
                return;
            }

            if (stateRef.current === 'idle') return;

            if (stateRef.current === 'park') {
                setState('expand');
                dirRef.current = 'out';
                wait(PARK_MS, step);
                return;
            }

            if (dirRef.current === 'out' && timerRef.current) return;

            clearTimer();
            setState('idle');
            dirRef.current = 'out';
        };

        const sync = () => step();

        btn.addEventListener('pointerenter', sync);
        btn.addEventListener('pointerleave', sync);
        btn.addEventListener('focus', sync);
        btn.addEventListener('blur', sync);

        return () => {
            clearTimer();

            btn.removeEventListener('pointerenter', sync);
            btn.removeEventListener('pointerleave', sync);
            btn.removeEventListener('focus', sync);
            btn.removeEventListener('blur', sync);
        };
    }, [clearTimer, setState, wait]);

    return { iconState, buttonRef };
}

/* -------------------------------------------------------------------------- */
/*  Animated chevron trail                                                     */
/* -------------------------------------------------------------------------- */

const TRAIL_OPACITIES = [1, 0.8, 0.6, 0.4, 0.2];

const ButtonIconSlideTrail = ({ iconClassName }) => {
    return (
        <>
            <span
                className="absolute inset-0 grid place-items-center opacity-100 transition-opacity duration-260 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[icon-state=expand]:opacity-0 motion-reduce:transition-none"
                aria-hidden="true"
            >
                <StackedChevronIcon
                    className={cn('size-6', iconClassName)}
                />
            </span>

            <span
                className="absolute inset-0 flex items-center justify-around px-3"
                aria-hidden="true"
            >
                {TRAIL_OPACITIES.map((opacity, index) => (
                    <span
                        key={opacity}
                        className={cn(
                            'size-6 -translate-x-1.5 opacity-0 transition-[opacity,translate] delay-0 duration-260 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-1.5 group-data-[icon-state=park]:opacity-0 motion-reduce:-translate-x-1.5! motion-reduce:transition-none motion-reduce:delay-0!',
                            index === 0 && 'group-data-[icon-state=expand]:delay-[40ms]',
                            index === 1 && 'group-data-[icon-state=expand]:delay-[65ms]',
                            index === 2 && 'group-data-[icon-state=expand]:delay-[90ms]',
                            index === 3 && 'group-data-[icon-state=expand]:delay-[115ms]',
                            index === 4 && 'group-data-[icon-state=expand]:delay-[140ms]'
                        )}
                    >
                        <StackedChevronIcon
                            className={cn('size-full', iconClassName)}
                            style={{ opacity }}
                        />
                    </span>
                ))}
            </span>
        </>
    );
};

/* -------------------------------------------------------------------------- */
/*  Main Icon Trail Button                                                     */
/* -------------------------------------------------------------------------- */

const IconTrailButton = ({
    children,
    labelClassName,
    className,
    ...props
}) => {
    const { iconState, buttonRef } = useButtonIconSlide();

    const isLink = typeof props.href === 'string';
    const Tag = isLink ? 'a' : 'button';

    const tagProps = isLink
        ? props
        : { type: 'button', ...props };

    return (
        <Tag
            {...tagProps}
            ref={buttonRef}
            data-btn-icon-slide
            data-icon-state={iconState}
            className={cn(
                'group relative inline-flex h-12 origin-center cursor-pointer items-center overflow-hidden rounded-full bg-[#111114] p-1 text-[#FF1E56] border border-[#FF1E56]/30 shadow-[0_1px_1px_rgba(16,24,40,0.16)] transition-[scale,border-color,box-shadow] duration-280 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none select-none hover:border-[#FF1E56]/70 hover:shadow-[0_0_20px_rgba(255,30,86,0.2)] focus-visible:ring-2 focus-visible:ring-[#FF1E56] not-disabled:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100',

                className
            )}
        >
            {/* Animated Icon Background */}
            <span className="absolute inset-y-1 left-1 z-10 w-13 overflow-hidden rounded-full bg-[#FF1E56] text-[#08080A] shadow-[0_0_15px_rgba(255,30,86,0.35)] transition-[width,left] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[icon-state=expand]:w-[calc(100%-8px)] group-data-[icon-state=expand]:duration-640 group-data-[icon-state=park]:left-[calc(100%-3.25rem-0.25rem)] motion-reduce:transition-none">

                <ButtonIconSlideTrail iconClassName="fill-[#08080A]" />

            </span>

            {/* Button Label */}
            <span
                className={cn(
                    'relative z-20 mr-3 ml-15 origin-center scale-100 font-font-[Outfit,sans-serif] text-base font-normal whitespace-nowrap transition-[scale,opacity,margin] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-data-[icon-state=expand]:scale-90 group-data-[icon-state=expand]:opacity-0 group-data-[icon-state=expand]:duration-640 group-data-[icon-state=park]:mr-15 group-data-[icon-state=park]:ml-3 motion-reduce:scale-100! motion-reduce:transition-none',

                    labelClassName
                )}
            >
                {children}
            </span>
        </Tag>
    );
};

export default IconTrailButton;
