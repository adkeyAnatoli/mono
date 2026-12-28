'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ChangeEvent, useTransition } from 'react';
import { useParams } from 'next/navigation';
import styles from './localeSwitch.module.css';
import { usePathname, useRouter } from '@/src/i18n/navigation';

export default function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const localActive = useLocale();
  const t = useTranslations('LanguageSelect');
  const pathname = usePathname();
  const params = useParams();

  const onSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- pathname and params always match the current route
        { pathname, params },
        { locale: nextLocale }
      );
    });
  };

  return (
    <div className={styles.selectContainer}>
      <Image
        className={styles.selectBefore}
        src="/svg/lang.svg"
        alt="Select"
        width={18}
        height={18}
        priority
      />
      <label htmlFor="select" className={styles.label}>
        <select
          value={localActive}
          className={styles.select}
          onChange={onSelectChange}
          disabled={isPending}
          id="select"
          name="select"
          aria-label="select"
        >
          <option className={styles.option} value="pl-PL">
            {t('polish')}
          </option>
          <option className={styles.option} value="en">
            {t('english')}
          </option>
          <option className={styles.option} value="de-DE">
            {t('german')}
          </option>
        </select>
      </label>
    </div>
  );
}
