'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import langSelect from '@/public/svg/lang.svg';
import { ChangeEvent, useTransition } from 'react';
import { useParams } from 'next/navigation';
import styles from './localeSwitch.module.css';
import { usePathname, useRouter } from '@/i18n/navigation';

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
        // @ts-expect-error -- pathname/params always match current route
        { pathname, params },
        { locale: nextLocale }
      );
    });
  };

  return (
    <div className={styles.selectContainer}>
      <Image
        className={styles.selectBefore}
        src={langSelect}
        alt=""
        width={18}
        height={18}
        priority
      />
      <label htmlFor="locale-select" className={styles.label}>
        <select
          defaultValue={localActive}
          className={styles.select}
          onChange={onSelectChange}
          disabled={isPending}
          id="locale-select"
          name="locale-select"
          aria-label="Language"
        >
          <option className={styles.option} value="fr-FR">
            {t('french')}
          </option>
          <option className={styles.option} value="en">
            {t('english')}
          </option>
        </select>
      </label>
    </div>
  );
}
