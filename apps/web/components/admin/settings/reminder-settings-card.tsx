import { Clock } from "lucide-react";
import { ToggleSwitch } from "../../shared/toggle-switch";
import { GlassStepper } from "../../shared/glass-stepper";

interface ReminderSettingsCardProps {
	reminderEnabled: boolean;
	adhanEnabled: boolean;
	preReminderEnabled: boolean;
	preReminderMinutes: number;
	lateGraceMinutes: number;
	onChangeReminderEnabled: (val: boolean) => void;
	onChangeAdhanEnabled: (val: boolean) => void;
	onChangePreReminderEnabled: (val: boolean) => void;
	onChangePreMinutes: (val: number) => void;
	onChangeLateGrace: (val: number) => void;
}

export function ReminderSettingsCard({
	reminderEnabled,
	adhanEnabled,
	preReminderEnabled,
	preReminderMinutes,
	lateGraceMinutes,
	onChangeReminderEnabled,
	onChangeAdhanEnabled,
	onChangePreReminderEnabled,
	onChangePreMinutes,
	onChangeLateGrace,
}: ReminderSettingsCardProps) {
	return (
		<div className="glass-panel glass-sheen rounded-3xl border border-slate-200/80 bg-white/95 p-5 sm:p-6 shadow-2xs space-y-5 dark:border-white/10 dark:bg-[#0D1C2E]/80">
			<div className="flex items-center gap-2 border-b border-slate-100 dark:border-white/10 pb-3">
				<Clock className="h-4 w-4 text-[#1D5FA7] dark:text-[#6BA9D8]" />
				<h2 className="text-sm font-bold text-[#102A46] dark:text-white">
					Kebijakan Pengingat Shalat
				</h2>
			</div>

			<div className="space-y-4 text-xs">
				<ToggleSwitch
					id="reminder-enabled-switch"
					checked={reminderEnabled}
					onChange={onChangeReminderEnabled}
					label="Aktifkan Seluruh Jadwal Pengingat Shalat"
					description="Bila dinonaktifkan, generator tidak akan membuat jadwal pesan baru."
				/>

				<div className="border-t border-slate-100 dark:border-white/5 pt-3">
					<ToggleSwitch
						id="adhan-enabled-switch"
						checked={adhanEnabled}
						onChange={onChangeAdhanEnabled}
						label="Pesan Saat Masuk Waktu Shalat (Adzan)"
						description="Mengirim pesan tepat saat waktu shalat tiba (Subuh, Dzuhur/Jumat, Ashar, Maghrib, Isya)."
					/>
				</div>

				<div className="border-t border-slate-100 dark:border-white/5 pt-3">
					<ToggleSwitch
						id="pre-reminder-enabled-switch"
						checked={preReminderEnabled}
						onChange={onChangePreReminderEnabled}
						label="Pesan Pengingat Persiapan (Pre-Reminder)"
						description="Mengirim pengingat beberapa menit sebelum waktu shalat masuk agar jamaah dapat bersiap-siap."
					/>
				</div>

				<div className="grid grid-cols-1 gap-4 pt-3 border-t border-slate-100 dark:border-white/5 sm:grid-cols-2">
					<div className="flex flex-col p-3 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
						<label className="block font-bold text-xs text-[#102A46] dark:text-slate-200 mb-2">
							Menit Pre-Reminder:
						</label>
						<div className="flex items-center gap-3">
							<GlassStepper
								min={1}
								max={60}
								value={preReminderMinutes}
								onChange={onChangePreMinutes}
								unit="mnt"
								ariaLabel="Menit Pre-Reminder"
							/>
						</div>
						<span className="text-[10px] text-slate-600 font-medium dark:text-slate-400 mt-2">Rentang: 1 - 60 menit sebelum adzan.</span>
					</div>

					<div className="flex flex-col p-3 rounded-2xl bg-slate-50/70 border border-slate-200/70 dark:bg-slate-900/40 dark:border-white/5">
						<label className="block font-bold text-xs text-[#102A46] dark:text-slate-200 mb-2">
							Toleransi Keterlambatan (Late Grace):
						</label>
						<div className="flex items-center gap-3">
							<GlassStepper
								min={1}
								max={100}
								value={lateGraceMinutes}
								onChange={onChangeLateGrace}
								unit="mnt"
								ariaLabel="Toleransi Keterlambatan"
							/>
						</div>
						<span className="text-[10px] text-slate-600 font-medium dark:text-slate-400 mt-2">
							Pesan yang tertunda melebihi menit ini otomatis ditandai <code className="dark:text-sky-300">EXPIRED</code> (tidak dikirim).
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
