"use client";

import { useEffect, useState, useId } from "react";

export interface GlassStepperProps {
	value: number;
	onChange: (value: number) => void;
	min?: number;
	max?: number;
	step?: number;
	unit?: string;
	showSign?: boolean;
	size?: "sm" | "md";
	disabled?: boolean;
	ariaLabel?: string;
	className?: string;
}

function clampValue(val: number, min: number, max: number, step: number): number {
	let clamped = Math.min(max, Math.max(min, val));
	// Tangani presisi float (misal step 0.1 atau 0.5)
	if (step < 1) {
		const decimals = step.toString().split(".")[1]?.length || 1;
		clamped = Number(clamped.toFixed(decimals));
	} else {
		clamped = Math.round(clamped);
	}
	return clamped;
}

export function GlassStepper({
	value,
	onChange,
	min = -100,
	max = 100,
	step = 1,
	unit,
	showSign = false,
	size = "md",
	disabled = false,
	ariaLabel,
	className = "",
}: GlassStepperProps) {
	const inputId = useId();
	const [textValue, setTextValue] = useState<string>(() => value.toString());
	const [isFocused, setIsFocused] = useState(false);

	useEffect(() => {
		if (!isFocused) {
			setTextValue(value.toString());
		}
	}, [value, isFocused]);

	const canDecrease = !disabled && value > min;
	const canIncrease = !disabled && value < max;

	const handleDecrease = () => {
		if (!canDecrease) return;
		const next = clampValue(value - step, min, max, step);
		onChange(next);
	};

	const handleIncrease = () => {
		if (!canIncrease) return;
		const next = clampValue(value + step, min, max, step);
		onChange(next);
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const raw = e.target.value;
		setTextValue(raw);
		const parsed = step < 1 ? Number.parseFloat(raw) : Number.parseInt(raw, 10);
		if (!Number.isNaN(parsed)) {
			onChange(clampValue(parsed, min, max, step));
		}
	};

	const handleBlur = () => {
		setIsFocused(false);
		const parsed = step < 1 ? Number.parseFloat(textValue) : Number.parseInt(textValue, 10);
		if (Number.isNaN(parsed)) {
			setTextValue(value.toString());
		} else {
			const clamped = clampValue(parsed, min, max, step);
			onChange(clamped);
			setTextValue(clamped.toString());
		}
	};

	const formatDisplay = (val: number) => {
		const prefix = showSign && val > 0 ? "+" : "";
		return `${prefix}${val}`;
	};

	const containerClasses = size === "sm" ? "glass-stepper glass-stepper-sm" : "glass-stepper";

	return (
		<div
			className={`${containerClasses} ${disabled ? "opacity-60 pointer-events-none" : ""} ${className}`}
			role="group"
			aria-label={ariaLabel || "Pengatur Nilai"}
		>
			<button
				type="button"
				className="stepper-btn focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
				onClick={handleDecrease}
				disabled={!canDecrease}
				aria-label="Kurangi nilai"
			>
				−
			</button>

			<div className="stepper-value relative flex items-center justify-center gap-0.5">
				{isFocused ? (
					<input
						id={inputId}
						type="number"
						step={step}
						min={min}
						max={max}
						value={textValue}
						onChange={handleInputChange}
						onBlur={handleBlur}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								(e.target as HTMLInputElement).blur();
							}
						}}
						autoFocus
						className="w-full bg-transparent text-center font-bold text-inherit outline-none focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
						aria-label={ariaLabel || "Nilai"}
					/>
				) : (
					<button
						type="button"
						onClick={() => setIsFocused(true)}
						className="flex items-center justify-center gap-0.5 w-full h-full cursor-text font-bold text-inherit bg-transparent border-none p-0 focus:outline-none"
						title="Klik untuk mengetik angka langsung"
					>
						<span>{formatDisplay(value)}</span>
						{unit && (
							<span className="text-[10px] font-medium opacity-75 ml-0.5">{unit}</span>
						)}
					</button>
				)}
			</div>

			<button
				type="button"
				className="stepper-btn focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
				onClick={handleIncrease}
				disabled={!canIncrease}
				aria-label="Tambah nilai"
			>
				+
			</button>
		</div>
	);
}
