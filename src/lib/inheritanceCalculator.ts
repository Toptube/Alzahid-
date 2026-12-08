/**
 * Authentic Sunni Islamic Inheritance (علم المواريث — الفرائض) Calculator Engine
 * -----------------------------------------------------------------------------
 * Grounded in Surah An-Nisa (4:11, 4:12, 4:176), Jumhur Jurisprudence & Al-Azhar / Egyptian Law 77/1943:
 * - Fixed Quranic shares (أصحاب الفروض)
 * - Al-Umariyyatan special case (العمريتان)
 * - Residuaries (العصبات: بالنفس وبالغير ومع الغير)
 * - Exclusion rules (الحجب) with explicit legal reasons
 * - Proportional reduction (العول) when fixed shares exceed unity
 * - Proportional redistribution (الرد) to non-spouse Quranic heirs when surplus remains
 */

export interface InheritanceInput {
  estateAmount: number;
  deceasedGender: 'male' | 'female';
  hasHusband: boolean; // only if female
  wivesCount: number;  // 0..4 only if male
  sonsCount: number;
  daughtersCount: number;
  hasFather: boolean;
  hasMother: boolean;
  hasPaternalGrandfather: boolean;
  hasGrandmother: boolean;
  fullBrothersCount: number;
  fullSistersCount: number;
  maternalSiblingsCount: number;
}

export interface HeirShareResult {
  id: string;
  labelAr: string;
  labelEn: string;
  count: number;
  fractionLabel: string;
  basisAr: string;
  basisEn: string;
  verseRefAr: string;
  totalShareRatio: number; // 0..1
  totalAmount: number;
  perHeirAmount: number;
}

export interface ExcludedHeirNote {
  labelAr: string;
  labelEn: string;
  reasonAr: string;
  reasonEn: string;
}

export interface InheritanceComputationResult {
  shares: HeirShareResult[];
  excluded: ExcludedHeirNote[];
  appliedAwl: boolean;
  appliedRadd: boolean;
  appliedUmariyyatan: boolean;
  baytAlMalRemainder: number;
  totalDistributed: number;
}

interface InternalHeir {
  id: string;
  labelAr: string;
  labelEn: string;
  count: number;
  fractionLabel: string;
  basisAr: string;
  basisEn: string;
  verseRefAr: string;
  ratio: number;
  isSpouse?: boolean;
}

export function calculateIslamicInheritance(input: InheritanceInput): InheritanceComputationResult {
  const estate = Math.max(0, Number(input.estateAmount) || 0);
  const hasHusband = input.deceasedGender === 'female' && input.hasHusband;
  const wivesCount = input.deceasedGender === 'male' ? Math.min(4, Math.max(0, Math.floor(input.wivesCount))) : 0;
  const sons = Math.max(0, Math.floor(input.sonsCount));
  const daughters = Math.max(0, Math.floor(input.daughtersCount));
  const hasFather = Boolean(input.hasFather);
  const hasMother = Boolean(input.hasMother);
  const hasGrandfather = Boolean(input.hasPaternalGrandfather);
  const hasGrandmother = Boolean(input.hasGrandmother);
  const fullBrothers = Math.max(0, Math.floor(input.fullBrothersCount));
  const fullSisters = Math.max(0, Math.floor(input.fullSistersCount));
  const maternalSiblings = Math.max(0, Math.floor(input.maternalSiblingsCount));

  const hasDescendants = sons > 0 || daughters > 0;
  const hasMaleDescendant = sons > 0;
  const totalSiblingsCount = fullBrothers + fullSisters + maternalSiblings;

  const heirs: InternalHeir[] = [];
  const excluded: ExcludedHeirNote[] = [];

  // Track active ascendants after Hijab
  const effectiveGrandfather = hasGrandfather && !hasFather;
  if (hasGrandfather && hasFather) {
    excluded.push({
      labelAr: 'الجد (أبو الأب)',
      labelEn: 'Paternal Grandfather',
      reasonAr: 'محجوب حجب حرمان بوجود الأب.',
      reasonEn: 'Excluded by the presence of the Father.',
    });
  }

  const effectiveGrandmother = hasGrandmother && !hasMother;
  if (hasGrandmother && hasMother) {
    excluded.push({
      labelAr: 'الجدة',
      labelEn: 'Grandmother',
      reasonAr: 'محجوبة حجب حرمان بوجود الأم.',
      reasonEn: 'Excluded by the presence of the Mother.',
    });
  }

  // Siblings Hijab rules (Jumhur: Father or Son excludes all siblings; Grandfather also excludes maternal siblings)
  const fullSiblingsExcluded = hasMaleDescendant || hasFather;
  if (fullSiblingsExcluded && (fullBrothers > 0 || fullSisters > 0)) {
    const blockerAr = hasMaleDescendant ? 'وجود الابن' : 'وجود الأب';
    const blockerEn = hasMaleDescendant ? 'presence of a Son' : 'presence of the Father';
    if (fullBrothers > 0) {
      excluded.push({
        labelAr: fullBrothers === 1 ? 'الأخ الشقيق' : `الإخوة الأشقاء (${fullBrothers})`,
        labelEn: 'Full Brother(s)',
        reasonAr: `محجوبون بـ${blockerAr}.`,
        reasonEn: `Excluded by ${blockerEn}.`,
      });
    }
    if (fullSisters > 0) {
      excluded.push({
        labelAr: fullSisters === 1 ? 'الأخت الشقيقة' : `الأخوات الشقيقات (${fullSisters})`,
        labelEn: 'Full Sister(s)',
        reasonAr: `محجوبات بـ${blockerAr}.`,
        reasonEn: `Excluded by ${blockerEn}.`,
      });
    }
  }

  const maternalExcluded = hasDescendants || hasFather || effectiveGrandfather;
  if (maternalExcluded && maternalSiblings > 0) {
    const blockerAr = hasDescendants
      ? 'وجود الفرع الوارث (الأبناء أو البنات)'
      : 'وجود الأصل الوارث الذكر (الأب أو الجد)';
    const blockerEn = hasDescendants
      ? 'presence of descendants'
      : 'presence of male ascendant (Father/Grandfather)';
    excluded.push({
      labelAr: maternalSiblings === 1 ? 'الأخ/الأخت لأم' : `الإخوة لأم (${maternalSiblings})`,
      labelEn: 'Maternal Sibling(s)',
      reasonAr: `محجوبون بـ${blockerAr}.`,
      reasonEn: `Excluded by ${blockerEn}.`,
    });
  }

  const activeFullBrothers = fullSiblingsExcluded ? 0 : fullBrothers;
  const activeFullSisters = fullSiblingsExcluded ? 0 : fullSisters;
  const activeMaternal = maternalExcluded ? 0 : maternalSiblings;

  // 1. Spouse Fixed Share (سورة النساء: ١٢)
  let spouseRatio = 0;
  if (hasHusband) {
    spouseRatio = hasDescendants ? 1 / 4 : 1 / 2;
    heirs.push({
      id: 'husband',
      labelAr: 'الزوج',
      labelEn: 'Husband',
      count: 1,
      fractionLabel: hasDescendants ? '١/٤' : '١/٢',
      basisAr: hasDescendants ? 'فرضاً (الربع لوجود الفرع الوارث)' : 'فرضاً (النصف لعدم وجود فرع وارث)',
      basisEn: hasDescendants ? 'Fixed 1/4 (descendants present)' : 'Fixed 1/2 (no descendants)',
      verseRefAr: 'سورة النساء — آية ١٢',
      ratio: spouseRatio,
      isSpouse: true,
    });
  } else if (wivesCount > 0) {
    spouseRatio = hasDescendants ? 1 / 8 : 1 / 4;
    heirs.push({
      id: 'wives',
      labelAr: wivesCount === 1 ? 'الزوجة' : `الزوجات (${wivesCount})`,
      labelEn: wivesCount === 1 ? 'Wife' : `Wives (${wivesCount})`,
      count: wivesCount,
      fractionLabel: hasDescendants ? '١/٨' : '١/٤',
      basisAr: hasDescendants ? 'فرضاً (الثمن لوجود الفرع الوارث)' : 'فرضاً (الربع لعدم وجود فرع وارث)',
      basisEn: hasDescendants ? 'Fixed 1/8 (descendants present)' : 'Fixed 1/4 (no descendants)',
      verseRefAr: 'سورة النساء — آية ١٢',
      ratio: spouseRatio,
      isSpouse: true,
    });
  }

  // Check Al-Umariyyatan special case (Spouse + Father + Mother ONLY, no descendants, < 2 siblings)
  const isUmariyyatan =
    (hasHusband || wivesCount > 0) &&
    hasFather &&
    hasMother &&
    !hasDescendants &&
    totalSiblingsCount < 2;

  // 2. Mother Fixed Share (سورة النساء: ١١)
  if (hasMother) {
    if (isUmariyyatan) {
      const remAfterSpouse = 1 - spouseRatio;
      const motherRatio = remAfterSpouse / 3;
      heirs.push({
        id: 'mother',
        labelAr: 'الأم',
        labelEn: 'Mother',
        count: 1,
        fractionLabel: '١/٣ الباقي',
        basisAr: 'المسألة العُمرية: ثلث الباقي بعد نصيب أحد الزوجين',
        basisEn: 'Al-Umariyyatan: 1/3 of remainder after spouse',
        verseRefAr: 'سورة النساء — آية ١١ (قضاء عمر بن الخطاب رضي الله عنه)',
        ratio: motherRatio,
      });
    } else {
      const getsSixth = hasDescendants || totalSiblingsCount >= 2;
      heirs.push({
        id: 'mother',
        labelAr: 'الأم',
        labelEn: 'Mother',
        count: 1,
        fractionLabel: getsSixth ? '١/٦' : '١/٣',
        basisAr: getsSixth
          ? 'فرضاً (السدس لوجود الفرع الوارث أو جمع من الإخوة)'
          : 'فرضاً (الثلث لعدم وجود فرع وارث ولا جمع من الإخوة)',
        basisEn: getsSixth
          ? 'Fixed 1/6 (descendants or 2+ siblings present)'
          : 'Fixed 1/3 (no descendants or 2+ siblings)',
        verseRefAr: 'سورة النساء — آية ١١',
        ratio: getsSixth ? 1 / 6 : 1 / 3,
      });
    }
  } else if (effectiveGrandmother) {
    heirs.push({
      id: 'grandmother',
      labelAr: 'الجدة',
      labelEn: 'Grandmother',
      count: 1,
      fractionLabel: '١/٦',
      basisAr: 'فرضاً (السدس لعدم وجود الأم)',
      basisEn: 'Fixed 1/6 (Mother absent)',
      verseRefAr: 'السنة النبوية والإجماع',
      ratio: 1 / 6,
    });
  }

  // 3. Father / Grandfather Fixed Share (if descendants exist)
  let fatherAsabahOnly = false;
  let fatherFixedAndAsabah = false;
  if (hasFather) {
    if (hasMaleDescendant) {
      heirs.push({
        id: 'father',
        labelAr: 'الأب',
        labelEn: 'Father',
        count: 1,
        fractionLabel: '١/٦',
        basisAr: 'فرضاً (السدس لوجود الابن الذكر)',
        basisEn: 'Fixed 1/6 (Male descendant present)',
        verseRefAr: 'سورة النساء — آية ١١',
        ratio: 1 / 6,
      });
    } else if (daughters > 0) {
      fatherFixedAndAsabah = true;
      heirs.push({
        id: 'father',
        labelAr: 'الأب',
        labelEn: 'Father',
        count: 1,
        fractionLabel: '١/٦ + الباقي',
        basisAr: 'السدس فرضاً والباقي تعصيباً لوجود البنات فقط',
        basisEn: 'Fixed 1/6 + Residuary (Daughters only)',
        verseRefAr: 'سورة النساء — آية ١١',
        ratio: 1 / 6,
      });
    } else {
      fatherAsabahOnly = true;
    }
  } else if (effectiveGrandfather) {
    if (hasMaleDescendant) {
      heirs.push({
        id: 'grandfather',
        labelAr: 'الجد (أبو الأب)',
        labelEn: 'Paternal Grandfather',
        count: 1,
        fractionLabel: '١/٦',
        basisAr: 'فرضاً (السدس لوجود الابن الذكر عند غياب الأب)',
        basisEn: 'Fixed 1/6 (Male descendant present, Father absent)',
        verseRefAr: 'قياساً على الأب — سورة النساء ١١',
        ratio: 1 / 6,
      });
    } else if (daughters > 0) {
      heirs.push({
        id: 'grandfather',
        labelAr: 'الجد (أبو الأب)',
        labelEn: 'Paternal Grandfather',
        count: 1,
        fractionLabel: '١/٦ + الباقي',
        basisAr: 'السدس فرضاً والباقي تعصيباً',
        basisEn: 'Fixed 1/6 + Residuary',
        verseRefAr: 'سورة النساء — آية ١١',
        ratio: 1 / 6,
      });
    }
  }

  // 4. Daughters Fixed Share (when NO sons)
  if (daughters > 0 && sons === 0) {
    const dRatio = daughters === 1 ? 1 / 2 : 2 / 3;
    heirs.push({
      id: 'daughters',
      labelAr: daughters === 1 ? 'البنت' : `البنات (${daughters})`,
      labelEn: daughters === 1 ? 'Daughter' : `Daughters (${daughters})`,
      count: daughters,
      fractionLabel: daughters === 1 ? '١/٢' : '٢/٣',
      basisAr: daughters === 1 ? 'فرضاً (النصف لانفرادها وعدم وجود ابن)' : 'فرضاً (الثلثان لتعددهن وعدم وجود ابن)',
      basisEn: daughters === 1 ? 'Fixed 1/2 (Sole daughter, no sons)' : 'Fixed 2/3 (Multiple daughters, no sons)',
      verseRefAr: 'سورة النساء — آية ١١',
      ratio: dRatio,
    });
  }

  // 5. Maternal Siblings Fixed Share (سورة النساء: ١٢)
  if (activeMaternal > 0) {
    const mRatio = activeMaternal === 1 ? 1 / 6 : 1 / 3;
    heirs.push({
      id: 'maternal_siblings',
      labelAr: activeMaternal === 1 ? 'الأخ / الأخت لأم' : `الإخوة لأم (${activeMaternal})`,
      labelEn: activeMaternal === 1 ? 'Maternal Sibling' : `Maternal Siblings (${activeMaternal})`,
      count: activeMaternal,
      fractionLabel: activeMaternal === 1 ? '١/٦' : '١/٣',
      basisAr:
        activeMaternal === 1
          ? 'فرضاً (السدس في الكلالة)'
          : 'فرضاً (الثلث يشتركون فيه بالتساوي ذكوراً وإناثاً)',
      basisEn:
        activeMaternal === 1
          ? 'Fixed 1/6 (Kalalah)'
          : 'Fixed 1/3 shared equally regardless of gender',
      verseRefAr: 'سورة النساء — آية ١٢',
      ratio: mRatio,
    });
  }

  // 6. Full Sisters Fixed Share (when NO descendants, NO father, NO grandfather, NO full brothers)
  const fullSistersAsabahMaAlGhayr =
    activeFullSisters > 0 && activeFullBrothers === 0 && !hasFather && !effectiveGrandfather && sons === 0 && daughters > 0;

  if (
    activeFullSisters > 0 &&
    activeFullBrothers === 0 &&
    !hasDescendants &&
    !hasFather &&
    !effectiveGrandfather
  ) {
    const sRatio = activeFullSisters === 1 ? 1 / 2 : 2 / 3;
    heirs.push({
      id: 'full_sisters',
      labelAr: activeFullSisters === 1 ? 'الأخت الشقيقة' : `الأخوات الشقيقات (${activeFullSisters})`,
      labelEn: activeFullSisters === 1 ? 'Full Sister' : `Full Sisters (${activeFullSisters})`,
      count: activeFullSisters,
      fractionLabel: activeFullSisters === 1 ? '١/٢' : '٢/٣',
      basisAr: activeFullSisters === 1 ? 'فرضاً (النصف في الكلالة)' : 'فرضاً (الثلثان في الكلالة)',
      basisEn: activeFullSisters === 1 ? 'Fixed 1/2 (Kalalah)' : 'Fixed 2/3 (Kalalah)',
      verseRefAr: 'سورة النساء — آية ١٧٦',
      ratio: sRatio,
    });
  }

  // Sum of fixed shares so far
  const fixedSum = heirs.reduce((acc, h) => acc + h.ratio, 0);
  let remainder = Math.max(0, 1 - fixedSum);
  let hasAsabah = false;

  // 7. Distribute Remainder to Residuaries (العصبات) in strict priority order
  if (sons > 0) {
    hasAsabah = true;
    const totalParts = sons * 2 + daughters;
    const sonsRatio = remainder * ((sons * 2) / totalParts);
    heirs.push({
      id: 'sons',
      labelAr: sons === 1 ? 'الابن' : `الأبناء (${sons})`,
      labelEn: sons === 1 ? 'Son' : `Sons (${sons})`,
      count: sons,
      fractionLabel: daughters > 0 ? 'تعصيباً (للذكر مثل حظ الأنثيين)' : 'الباقي تعصيباً',
      basisAr: daughters > 0 ? 'عصبة بالنفس مع البنات (للذكر مثل حظ الأنثيين)' : 'عصبة بالنفس (يأخذ الباقي)',
      basisEn: daughters > 0 ? 'Residuary with Daughters (2:1)' : 'Residuary (takes remainder)',
      verseRefAr: 'سورة النساء — آية ١١',
      ratio: sonsRatio,
    });
    if (daughters > 0) {
      const daughtersRatio = remainder * (daughters / totalParts);
      heirs.push({
        id: 'daughters',
        labelAr: daughters === 1 ? 'البنت' : `البنات (${daughters})`,
        labelEn: daughters === 1 ? 'Daughter' : `Daughters (${daughters})`,
        count: daughters,
        fractionLabel: 'تعصيباً بالغير',
        basisAr: 'عصبة بالغير مع الأبناء (للذكر مثل حظ الأنثيين)',
        basisEn: 'Residuary with Sons (2:1)',
        verseRefAr: 'سورة النساء — آية ١١',
        ratio: daughtersRatio,
      });
    }
    remainder = 0;
  } else if (fatherAsabahOnly) {
    hasAsabah = true;
    heirs.push({
      id: 'father',
      labelAr: 'الأب',
      labelEn: 'Father',
      count: 1,
      fractionLabel: 'الباقي تعصيباً',
      basisAr: isUmariyyatan
        ? 'المسألة العُمرية: الباقي تعصيباً (ضعف نصيب الأم)'
        : 'عصبة بالنفس لعدم وجود فرع وارث',
      basisEn: 'Residuary (no descendants)',
      verseRefAr: 'سورة النساء — آية ١١',
      ratio: remainder,
    });
    remainder = 0;
  } else if (fatherFixedAndAsabah) {
    hasAsabah = true;
    const fatherItem = heirs.find((h) => h.id === 'father');
    if (fatherItem && remainder > 0) {
      fatherItem.ratio += remainder;
    }
    remainder = 0;
  } else if (effectiveGrandfather && !hasMaleDescendant) {
    hasAsabah = true;
    const gfItem = heirs.find((h) => h.id === 'grandfather');
    if (gfItem) {
      if (remainder > 0) gfItem.ratio += remainder;
    } else {
      heirs.push({
        id: 'grandfather',
        labelAr: 'الجد (أبو الأب)',
        labelEn: 'Paternal Grandfather',
        count: 1,
        fractionLabel: 'الباقي تعصيباً',
        basisAr: 'عصبة بالنفس عند غياب الأب والابن',
        basisEn: 'Residuary (Father & Son absent)',
        verseRefAr: 'أحكام المواريث — قول أبي حنيفة',
        ratio: remainder,
      });
    }
    remainder = 0;
  } else if (activeFullBrothers > 0) {
    hasAsabah = true;
    const parts = activeFullBrothers * 2 + activeFullSisters;
    heirs.push({
      id: 'full_brothers',
      labelAr: activeFullBrothers === 1 ? 'الأخ الشقيق' : `الإخوة الأشقاء (${activeFullBrothers})`,
      labelEn: activeFullBrothers === 1 ? 'Full Brother' : `Full Brothers (${activeFullBrothers})`,
      count: activeFullBrothers,
      fractionLabel: activeFullSisters > 0 ? 'تعصيباً (للذكر مثل حظ الأنثيين)' : 'الباقي تعصيباً',
      basisAr: 'عصبة بالنفس في الكلالة',
      basisEn: 'Residuary in Kalalah',
      verseRefAr: 'سورة النساء — آية ١٧٦',
      ratio: remainder * ((activeFullBrothers * 2) / parts),
    });
    if (activeFullSisters > 0) {
      heirs.push({
        id: 'full_sisters',
        labelAr: activeFullSisters === 1 ? 'الأخت الشقيقة' : `الأخوات الشقيقات (${activeFullSisters})`,
        labelEn: activeFullSisters === 1 ? 'Full Sister' : `Full Sisters (${activeFullSisters})`,
        count: activeFullSisters,
        fractionLabel: 'تعصيباً بالغير',
        basisAr: 'عصبة بالغير مع الإخوة الأشقاء (للذكر مثل حظ الأنثيين)',
        basisEn: 'Residuary with Full Brothers (2:1)',
        verseRefAr: 'سورة النساء — آية ١٧٦',
        ratio: remainder * (activeFullSisters / parts),
      });
    }
    remainder = 0;
  } else if (fullSistersAsabahMaAlGhayr) {
    hasAsabah = true;
    heirs.push({
      id: 'full_sisters',
      labelAr: activeFullSisters === 1 ? 'الأخت الشقيقة' : `الأخوات الشقيقات (${activeFullSisters})`,
      labelEn: activeFullSisters === 1 ? 'Full Sister' : `Full Sisters (${activeFullSisters})`,
      count: activeFullSisters,
      fractionLabel: 'الباقي عصبة مع الغير',
      basisAr: 'عصبة مع الغير مع البنات (اجعلوا الأخوات مع البنات عصبة)',
      basisEn: 'Residuary alongside Daughters',
      verseRefAr: 'قضاء الصحابة والجمهور',
      ratio: remainder,
    });
    remainder = 0;
  }

  // 8. Handle Awl (العول — Fixed Shares > 1)
  let appliedAwl = false;
  let appliedRadd = false;
  const totalAfterAsabah = heirs.reduce((acc, h) => acc + h.ratio, 0);

  if (totalAfterAsabah > 1 + 1e-9) {
    appliedAwl = true;
    for (const h of heirs) {
      h.ratio = h.ratio / totalAfterAsabah;
    }
  } else if (!hasAsabah && totalAfterAsabah < 1 - 1e-9 && heirs.length > 0) {
    // 9. Handle Radd (الرد — surplus redistributed proportionally to non-spouse heirs;
    //    if ONLY spouse exists, per Egyptian Law 77/1943 & Hanafi opinion, spouse receives Radd too!)
    const surplus = 1 - totalAfterAsabah;
    const nonSpouseHeirs = heirs.filter((h) => !h.isSpouse);
    if (nonSpouseHeirs.length > 0) {
      appliedRadd = true;
      const nonSpouseSum = nonSpouseHeirs.reduce((acc, h) => acc + h.ratio, 0);
      for (const h of nonSpouseHeirs) {
        h.ratio += surplus * (h.ratio / nonSpouseSum);
      }
    } else if (heirs.length === 1 && heirs[0].isSpouse) {
      appliedRadd = true;
      heirs[0].ratio = 1;
    }
  }

  const finalSum = heirs.reduce((acc, h) => acc + h.ratio, 0);
  const shares: HeirShareResult[] = heirs.map((h) => {
    const totalAmount = estate * h.ratio;
    return {
      id: h.id,
      labelAr: h.labelAr,
      labelEn: h.labelEn,
      count: h.count,
      fractionLabel: h.fractionLabel,
      basisAr: h.basisAr,
      basisEn: h.basisEn,
      verseRefAr: h.verseRefAr,
      totalShareRatio: h.ratio,
      totalAmount,
      perHeirAmount: h.count > 0 ? totalAmount / h.count : 0,
    };
  });

  return {
    shares,
    excluded,
    appliedAwl,
    appliedRadd,
    appliedUmariyyatan: isUmariyyatan,
    baytAlMalRemainder: Math.max(0, estate * (1 - finalSum)),
    totalDistributed: estate * finalSum,
  };
}
