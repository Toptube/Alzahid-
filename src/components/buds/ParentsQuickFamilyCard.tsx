import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Plus, Trash2, UserPlus, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  addFamilyMemberToState,
  getMemberAge,
  loadFamilyTreeState,
  removeFamilyMemberFromState,
  saveFamilyTreeState,
  type FamilyTreeState,
} from '../../lib/familyTreeService';
import { formatDigits } from '../../lib/arabicDigits';

export const ParentsQuickFamilyCard: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [tree, setTree] = useState<FamilyTreeState>(() =>
    loadFamilyTreeState('', isAr ? 'ar' : 'en')
  );

  // Parent quick-add state
  const [parentRole, setParentRole] = useState<'father' | 'mother'>('father');
  const [parentName, setParentName] = useState('');

  // Child quick-add state
  const [childRelation, setChildRelation] = useState<'son' | 'daughter'>('son');
  const [childName, setChildName] = useState('');
  const [childBirthDate, setChildBirthDate] = useState('');

  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setTree(loadFamilyTreeState('', isAr ? 'ar' : 'en'));
    window.addEventListener('zahed:family-tree-updated', sync);
    return () => window.removeEventListener('zahed:family-tree-updated', sync);
  }, [isAr]);

  const savedParents = tree.members.filter(
    (m) => m.relation === 'father' || m.relation === 'mother'
  );
  const savedChildren = tree.members.filter(
    (m) => m.relation === 'son' || m.relation === 'daughter' || m.relation === 'grandchild'
  );

  const handleAddParent = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = parentName.trim();
    if (!clean) return;

    const current = loadFamilyTreeState('', isAr ? 'ar' : 'en');
    // Save parent cleanly inside Family Tree:
    // If owner is still default placeholder, also sync ownerName/ownerRoleKey, and add explicit father/mother member if not present
    let nextTree: FamilyTreeState = { ...current };
    const isPlaceholderOwner =
      !nextTree.ownerName ||
      nextTree.ownerName === 'ولي الأمر' ||
      nextTree.ownerName === 'Family Host';

    if (isPlaceholderOwner) {
      nextTree = {
        ...nextTree,
        ownerName: clean,
        ownerGender: parentRole === 'mother' ? 'female' : 'male',
        ownerRoleKey: parentRole === 'mother' ? 'mom' : 'dad',
        familyTitle: isAr ? `شجرة عائلة ${clean}` : `${clean}'s Family Tree`,
      };
    }

    const existingSameRole = nextTree.members.find((m) => m.relation === parentRole);
    if (existingSameRole) {
      nextTree = {
        ...nextTree,
        members: nextTree.members.map((m) =>
          m.id === existingSameRole.id ? { ...m, name: clean } : m
        ),
      };
    } else {
      const added = addFamilyMemberToState(nextTree, {
        name: clean,
        relation: parentRole,
        gender: parentRole === 'mother' ? 'female' : 'male',
      });
      nextTree = added.state;
    }

    const saved = saveFamilyTreeState(nextTree);
    setTree(saved);
    setParentName('');
    // Automatically flip to the other parent role to make adding both parents effortless!
    const nextRole = parentRole === 'father' ? 'mother' : 'father';
    setParentRole(nextRole);
    setNotice(
      isAr
        ? `تم حفظ اسم ${parentRole === 'father' ? 'الأب' : 'الأم'} (${clean}) في شجرة العيلة بنجاح!`
        : `${parentRole === 'father' ? 'Father' : 'Mother'} (${clean}) saved to Family Tree!`
    );
  };

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = childName.trim();
    if (!clean) return;

    const current = loadFamilyTreeState('', isAr ? 'ar' : 'en');
    const added = addFamilyMemberToState(current, {
      name: clean,
      relation: childRelation,
      gender: childRelation === 'daughter' ? 'female' : 'male',
      birthDate: childBirthDate || undefined,
    });
    const saved = saveFamilyTreeState(added.state);
    setTree(saved);
    setChildName('');
    setChildBirthDate('');
    setNotice(
      isAr
        ? `تمت إضافة ${childRelation === 'daughter' ? 'الابنة' : 'الابن'} «${clean}» لشجرة العيلة وشهادة البطل!`
        : `Added ${childRelation} "${clean}" to Family Tree & Hero Certificates!`
    );
  };

  const handleRemoveMember = (id: string) => {
    const current = loadFamilyTreeState('', isAr ? 'ar' : 'en');
    const updated = removeFamilyMemberFromState(current, id);
    const saved = saveFamilyTreeState(updated);
    setTree(saved);
  };

  return (
    <div className="rounded-2xl border border-[#C9A24B]/55 bg-[var(--bg-canvas)]/90 p-3.5 sm:p-4 space-y-4">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
          <Users className="w-4 h-4 shrink-0" />
          <span>
            {isAr
              ? 'إعداد سريع لبيانات الأسرة والأبناء (مربوط بشجرة العيلة)'
              : 'Quick Family & Children Setup (Synced with Family Tree)'}
          </span>
        </div>
        <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
          {isAr
            ? 'سجّل اسم الأب والأم وأسماء الأبناء وتواريخ ميلادهم من هنا بسهولة — بتتحفظ تلقائياً في شجرة العيلة وبتظهر جاهزة في شهادات أبطال براعم الزاهد.'
            : 'Quickly register parents and children with birth dates here — automatically saved to your Family Tree and ready for Hero Certificates.'}
        </p>
      </div>

      {/* Form 1: Add Father / Mother */}
      <form
        onSubmit={handleAddParent}
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2.5"
      >
        <div className="text-xs font-extrabold text-[var(--text-primary)]">
          {isAr ? '١. تسجيل اسم الأب أو الأم' : '1. Register Father or Mother'}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setParentRole('father')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                parentRole === 'father'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'أب' : 'Father'}
            </button>
            <button
              type="button"
              onClick={() => setParentRole('mother')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                parentRole === 'mother'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'أم' : 'Mother'}
            </button>
          </div>

          <input
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            maxLength={40}
            placeholder={
              parentRole === 'father'
                ? isAr
                  ? 'اكتب اسم الأب...'
                  : "Enter father's name..."
                : isAr
                  ? 'اكتب اسم الأم...'
                  : "Enter mother's name..."
            }
            className="flex-1 min-w-[150px] min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
          />

          <button
            type="submit"
            disabled={!parentName.trim()}
            className="min-h-[38px] px-3.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isAr ? 'إضافة' : 'Add'}</span>
          </button>
        </div>
      </form>

      {/* Form 2: Add Son / Daughter + Birth Date */}
      <form
        onSubmit={handleAddChild}
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2.5"
      >
        <div className="text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <UserPlus className="w-3.5 h-3.5 text-[#2D5A27] dark:text-[#F0CB75]" />
          <span>{isAr ? '٢. إضافة ابن أو ابنة وتاريخ الميلاد' : '2. Add Son or Daughter & Birth Date'}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setChildRelation('son')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                childRelation === 'son'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'ابن' : 'Son'}
            </button>
            <button
              type="button"
              onClick={() => setChildRelation('daughter')}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                childRelation === 'daughter'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'ابنة' : 'Daughter'}
            </button>
          </div>

          <input
            type="text"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            maxLength={40}
            placeholder={
              childRelation === 'son'
                ? isAr
                  ? 'اكتب اسم الابن...'
                  : "Enter son's name..."
                : isAr
                  ? 'اكتب اسم الابنة...'
                  : "Enter daughter's name..."
            }
            className="flex-1 min-w-[140px] min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
          />
        </div>

        {/* Birth Date Field (Highlighted when entering child name) */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex-1 min-w-[180px] flex items-center gap-2 px-3 min-h-[38px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <Calendar className="w-3.5 h-3.5 text-[#9A6F1C] dark:text-[#F0CB75] shrink-0" />
            <span className="text-[11px] font-bold text-[var(--text-secondary)] shrink-0">
              {isAr ? 'تاريخ الميلاد:' : 'Birth Date:'}
            </span>
            <input
              type="date"
              value={childBirthDate}
              onChange={(e) => setChildBirthDate(e.target.value)}
              max={new Date().toISOString().slice(0, 10)}
              className="flex-1 min-w-0 bg-transparent text-xs font-bold text-[var(--text-primary)] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={!childName.trim()}
            className="min-h-[38px] px-4 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isAr ? 'حفظ وإضافة' : 'Save & Add'}</span>
          </button>
        </div>
      </form>

      {notice && (
        <div className="px-3 py-2 rounded-xl bg-emerald-600/12 border border-emerald-600/35 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Saved Family Summary Chips */}
      {(savedParents.length > 0 || savedChildren.length > 0) && (
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-extrabold text-[var(--text-secondary)]">
            {isAr ? 'أفراد الأسرة المسجّلون في شجرة العيلة:' : 'Saved Family Members:'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {savedParents.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-[#C9A24B]/50 bg-[var(--bg-surface)] text-xs font-extrabold text-[var(--text-primary)]"
              >
                <span className="text-[#9A6F1C] dark:text-[#F0CB75]">
                  {p.relation === 'father' ? (isAr ? 'أب:' : 'Father:') : isAr ? 'أم:' : 'Mother:'}
                </span>
                <span>{p.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveMember(p.id)}
                  aria-label={isAr ? 'حذف' : 'Remove'}
                  className="text-[var(--text-muted)] hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
            {savedChildren.map((c) => {
              const age = getMemberAge(c);
              return (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-emerald-600/40 bg-emerald-600/10 text-xs font-extrabold text-[var(--text-primary)]"
                >
                  <span className="text-emerald-700 dark:text-emerald-300">
                    {c.relation === 'daughter'
                      ? isAr
                        ? 'ابنة:'
                        : 'Daughter:'
                      : isAr
                        ? 'ابن:'
                        : 'Son:'}
                  </span>
                  <span>{c.name}</span>
                  {age !== null && (
                    <span className="text-[10px] font-bold text-[var(--text-secondary)]">
                      ({formatDigits(age, isAr)} {isAr ? 'سنة' : 'y'})
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(c.id)}
                    aria-label={isAr ? 'حذف' : 'Remove'}
                    className="text-[var(--text-muted)] hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
