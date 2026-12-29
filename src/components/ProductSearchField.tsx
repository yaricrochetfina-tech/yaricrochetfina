import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ProductSearchFieldProps {
  id?: string;
  autoFocus?: boolean;
  className?: string;
  live?: boolean;
  onSubmitted?: () => void;
}

export const ProductSearchField = ({
  id = 'product-search',
  autoFocus = false,
  className,
  live = false,
  onSubmitted,
}: ProductSearchFieldProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [value, setValue] = useState(urlQuery);

  useEffect(() => {
    setValue(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (!live) return;
    const handle = window.setTimeout(() => {
      const next = value.trim();
      if (next === urlQuery) return;
      const params = new URLSearchParams(searchParams);
      if (next) params.set('q', next);
      else params.delete('q');
      setSearchParams(params, { replace: true });
    }, 200);
    return () => window.clearTimeout(handle);
  }, [live, value, urlQuery, searchParams, setSearchParams]);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const next = value.trim();
    if (live) {
      const params = new URLSearchParams(searchParams);
      if (next) params.set('q', next);
      else params.delete('q');
      setSearchParams(params, { replace: true });
    } else {
      const params = new URLSearchParams();
      if (next) params.set('q', next);
      navigate({ pathname: '/colecciones', search: params.toString() ? `?${params.toString()}` : '' });
    }
    onSubmitted?.();
  };

  return (
    <form onSubmit={submit} className={className} role="search">
      <label htmlFor={id} className="sr-only">
        {t('products.searchLabel')}
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id={id}
          type="search"
          value={value}
          autoFocus={autoFocus}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t('products.searchPlaceholder')}
          className="h-11 pl-9"
        />
      </div>
    </form>
  );
};
