import React, { useState } from 'react';
import { CheckCircle2, Plus, Trash2, Users } from 'lucide-react';
import { ATTITUDE_SCENARIOS } from '../data/curriculumData';
import { GroupMember } from '../types/learning';
import { soundEngine } from '../utils/soundEngine';
import { RoleAvatarIllustration } from './KidIllustrations';

interface GroupCollaborationProps {
  groupName: string;
  onGroupNameChange: (name: string) => void;
  members: GroupMember[];
  onMembersChange: (members: GroupMember[]) => void;
  completedScenarios: Record<string, boolean>;
  onCompleteScenario: (scenarioId: string, isRecommended: boolean) => void;
  isTP4Completed: boolean;
}

const ROLES: GroupMember['role'][] = [
  'Ketua Percobaan',
  'Pengamat Alat',
  'Pencatat Data',
  'Penyaji Hasil',
];

export const GroupCollaboration: React.FC<GroupCollaborationProps> = ({
  groupName,
  onGroupNameChange,
  members,
  onMembersChange,
  completedScenarios,
  onCompleteScenario,
  isTP4Completed,
}) => {
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<GroupMember['role']>('Pengamat Alat');
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(
    {}
  );
  const [imgError, setImgError] = useState(false);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed || members.length >= 6) return;
    onMembersChange([
      ...members,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        role: newRole,
      },
    ]);
    setNewName('');
  };

  const handleRemoveMember = (id: string) => {
    onMembersChange(members.filter((m) => m.id !== id));
  };

  const handleRoleChange = (id: string, role: GroupMember['role']) => {
    onMembersChange(members.map((m) => (m.id === id ? { ...m, role } : m)));
  };

  const passedCount = Object.values(completedScenarios).filter(Boolean).length;

  return (
    <section
      id="kelompok"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-2 border-emerald-100"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">
            Tujuan Pembelajaran 4 · Sikap Aktif, Kerja Sama, Tanggung Jawab, &amp; Menghargai Pendapat
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Kerja Kelompok dan Sikap Ilmiah Saat Percobaan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
            Atur pembagian peran kelompokmu agar semua anggota aktif berpartisipasi, lalu latih sikap ilmiah melalui empat situasi kelas berikut.
          </p>
        </div>

        {isTP4Completed && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>TP 4 Tercapai ({passedCount}/4 situasi)</span>
          </span>
        )}
      </div>

      {/* Group Setup & Illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border-2 border-emerald-200 bg-white min-h-[240px]">
          {!imgError ? (
            <img
              src="/src/assets/images/ilustrasi_kerja_kelompok_1797424848914.jpg"
              alt="Empat siswa SD kelas 5 bekerja sama melakukan percobaan senter, prisma, dan garpu tala"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full min-h-[240px] bg-emerald-50 flex flex-col items-center justify-center p-6 text-center">
              <Users className="w-10 h-10 text-emerald-700 mb-2" />
              <p className="font-display font-semibold text-slate-900">
                Kolaborasi Kelompok Kelas 5
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-gradient-to-br from-emerald-50 via-white to-sky-50 border-2 border-emerald-300 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-3">
              Daftar Anggota &amp; Pembagian Peran
            </h3>

            <div className="mb-4">
              <label
                htmlFor="group-name-input"
                className="block text-xs font-bold text-emerald-800 mb-1"
              >
                Nama Kelompok
              </label>
              <input
                id="group-name-input"
                type="text"
                value={groupName}
                onChange={(e) => onGroupNameChange(e.target.value)}
                placeholder="Contoh: Kelompok Prisma 1"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
              />
            </div>

            <form
              onSubmit={handleAddMember}
              className="flex flex-col sm:flex-row gap-2 mb-4"
            >
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Tambah nama teman sekelompok..."
                aria-label="Nama anggota baru"
                className="flex-1 px-3.5 py-2 text-sm rounded-xl border-2 border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
              <select
                value={newRole}
                onChange={(e) =>
                  setNewRole(e.target.value as GroupMember['role'])
                }
                aria-label="Peran anggota baru"
                className="px-3 py-2 text-sm rounded-xl border-2 border-sky-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </form>

            <div className="divide-y divide-emerald-100 border-2 border-emerald-200 rounded-2xl overflow-hidden bg-white">
              {members.length === 0 ? (
                <p className="p-4 text-sm text-slate-600 text-center">
                  Belum ada anggota. Tambahkan nama anggota kelompokmu di atas.
                </p>
              ) : (
                members.map((member) => (
                  <div
                    key={member.id}
                    className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <RoleAvatarIllustration role={member.role} className="w-10 h-10 shrink-0" />
                      <span className="text-sm font-bold text-slate-900">
                        {member.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={member.role}
                        aria-label={`Peran untuk ${member.name}`}
                        onChange={(e) =>
                          handleRoleChange(
                            member.id,
                            e.target.value as GroupMember['role']
                          )
                        }
                        className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-200 bg-sky-50 text-sky-900"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        aria-label={`Hapus ${member.name}`}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Attitude Scenarios */}
      <div className="bg-gradient-to-br from-white via-emerald-50/40 to-amber-50/40 border-2 border-emerald-200 rounded-2xl p-6">
        <div className="pb-4 border-b border-emerald-200 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Latihan Sikap Saat Melakukan Pengamatan Bersama
            </h3>
            <p className="text-sm text-slate-700">
              Pilih tindakan yang paling menunjukkan sikap aktif, bekerja sama, bertanggung jawab, dan menghargai pendapat teman.
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 tabular-nums shrink-0">
            Sikap tepat: {passedCount} / {ATTITUDE_SCENARIOS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ATTITUDE_SCENARIOS.map((sc, scIdx) => {
            const chosenId = selectedChoices[sc.id];
            const chosenOption = sc.options.find((o) => o.id === chosenId);
            const cardTint =
              scIdx === 0
                ? 'border-sky-200 bg-sky-50/60'
                : scIdx === 1
                ? 'border-amber-200 bg-amber-50/60'
                : scIdx === 2
                ? 'border-emerald-200 bg-emerald-50/60'
                : 'border-rose-200 bg-rose-50/60';

            return (
              <div
                key={sc.id}
                className={`p-5 rounded-2xl border-2 flex flex-col justify-between gap-4 ${cardTint}`}
              >
                <div className="flex items-start gap-3">
                  <RoleAvatarIllustration
                    role={ROLES[scIdx % ROLES.length]}
                    className="w-11 h-11 shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-indigo-800 mb-1">
                      Fokus Sikap: {sc.valueFocus}
                    </p>
                    <p className="text-sm text-slate-900 leading-relaxed font-semibold">
                      {sc.situation}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {sc.options.map((opt) => {
                    const isSelected = chosenId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (opt.isRecommended) {
                            soundEngine.playSuccessChime();
                          } else {
                            soundEngine.playTryAgainTone();
                          }
                          setSelectedChoices((prev) => ({
                            ...prev,
                            [sc.id]: opt.id,
                          }));
                          onCompleteScenario(sc.id, opt.isRecommended);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm transition-colors min-h-[44px] ${
                          isSelected
                            ? opt.isRecommended
                              ? 'border-emerald-600 bg-emerald-100 text-emerald-950 font-bold'
                              : 'border-rose-500 bg-rose-100 text-rose-950 font-bold'
                            : 'border-white bg-white text-slate-700 hover:border-sky-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <p
                    className={`text-xs font-bold leading-relaxed ${
                      chosenOption.isRecommended
                        ? 'text-emerald-800'
                        : 'text-rose-800'
                    }`}
                  >
                    {chosenOption.feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
