import { Sliders } from "lucide-react";
import { GlassStepper } from "../../shared/glass-stepper";

interface AdjustmentsSettingsCardProps {
	adjFajr: number;
	adjSunrise: number;
	adjDhuhr: number;
	adjAsr: number;
	adjMaghrib: number;
	adjIsha: number;
	hijriAdjustmentDays: number;
	onChangeAdjFajr: (val: number) => void;
	onChangeAdjSunrise: (val: number) => void;
	onChangeAdjDhuhr: (val: number) => void;
	onChangeAdjAsr: (val: number) => void;
	onChangeAdjMaghrib: (val: number) => void;
	onChangeAdjIsha: (val: number) => void;
	onChangeHijriDays: (val: number) => void;
}

export function AdjustmentsSettingsCard({
	adjFajr,
	adjSunrise,
	adjDhuhr,
	adjAsr,
	adjMaghrib,
	adjIsha,
	hijriAdjustmentDays,
	onChangeAdjFajr,
	onChangeAdjSunrise,
	onChangeAdjDhuhr,
	onChangeAdjAsr,
	onChangeAdjMaghrib,
	onChangeAdjIsha,
	onChangeHijriDays,
}: AdjustmentsSettingsCardProps) {
	return (
		<div className="rounded-3xl glass-panel glass-sheen p-5 sm:p-6 shadow-2xs space-y-4">
			<div className="flex items-center gap-2 border-b border-slate-200/60 pb-3 dark:border-white/10">
				<Sliders className="h-4 w-4 text-[#1D5FA7] dark:text-[#6BA9D8]" />
				<h2 className="text-sm font-bold text-[#102A46] dark:text-white">
					Koreksi Menit Shalat (Ihtiyath: -10 s/d +10 Menit)
				</h2>
			</div>

			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Subuh:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjFajr}
						onChange={onChangeAdjFajr}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Subuh"
					/>
				</div>
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Terbit:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjSunrise}
						onChange={onChangeAdjSunrise}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Terbit"
					/>
				</div>
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Dzuhur / Jumat:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjDhuhr}
						onChange={onChangeAdjDhuhr}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Dzuhur"
					/>
				</div>
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Ashar:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjAsr}
						onChange={onChangeAdjAsr}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Ashar"
					/>
				</div>
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Maghrib:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjMaghrib}
						onChange={onChangeAdjMaghrib}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Maghrib"
					/>
				</div>
				<div className="flex flex-col items-center sm:items-start p-2.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
					<label className="block text-xs font-semibold text-[#102A46] mb-2 dark:text-slate-200">Isya:</label>
					<GlassStepper
						min={-10}
						max={10}
						value={adjIsha}
						onChange={onChangeAdjIsha}
						unit="mnt"
						showSign
						size="sm"
						ariaLabel="Koreksi Isya"
					/>
				</div>
			</div>

			<div className="border-t border-slate-200/60 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 dark:border-white/10">
				<div>
					<label className="block text-xs font-semibold text-[#102A46] mb-1 dark:text-slate-200">
						Penyesuaian Hari Hijriyah (-2 s/d +2 hari):
					</label>
					<span className="text-[11px] text-[#64748B] dark:text-slate-400">
						Digunakan untuk menyelaraskan tanggal hisab dengan hilal ru'yatul hilal lokal.
					</span>
				</div>
				<GlassStepper
					min={-2}
					max={2}
					value={hijriAdjustmentDays}
					onChange={onChangeHijriDays}
					unit="hari"
					showSign
					size="sm"
					ariaLabel="Penyesuaian Hari Hijriyah"
				/>
			</div>
		</div>
	);
}
