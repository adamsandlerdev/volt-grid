import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles, Shield, Truck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton, EmptyState } from '@/components/ui/misc';
import { Pagination } from '@/components/pagination';
import { useCategories, useStorefrontProducts } from '@/hooks/use-catalog';
import { cn, formatMoney } from '@/lib/utils';
import type { Product } from '@/lib/types';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1800&h=1100&q=80';

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="container grid min-h-[min(88vh,780px)] items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" />
            Spring tech collection — now live
          </div>
          <h1 className="animate-rise font-display text-4xl font-bold leading-tight tracking-wide sm:text-5xl lg:text-6xl">
            Upgrade your
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              everyday tech
            </span>
          </h1>
          <p className="animate-rise-delay max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Shop curated electronics from trusted brands — laptops, phones, audio, wearables, and
            smart home devices with verified specs and fast fulfillment.
          </p>
          <div className="animate-rise-delay-2 flex flex-wrap items-center gap-4 pt-2">
            <Button asChild size="lg">
              <a href="#catalog">
                Browse catalog <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/login">Track your order</Link>
            </Button>
          </div>
          <div className="animate-rise-delay-2 flex flex-wrap gap-6 pt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Truck className="size-4 text-primary" /> Free shipping $99+
            </span>
            <span className="flex items-center gap-2">
              <Shield className="size-4 text-primary" /> Authentic products only
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border/60 glow-ring">
            <img
              src={HERO_IMAGE}
              alt="Modern laptop and smartphone on a clean desk setup"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-xl glass-panel p-4">
              <p className="font-display text-lg font-semibold text-primary">VOLTGRID</p>
              <p className="text-sm text-muted-foreground">Premium electronics, delivered fast</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryChips({
  selected,
  onSelect,
}: {
  selected: string | undefined;
  onSelect: (id: string | undefined) => void;
}) {
  const { data: categories } = useCategories();
  const chip = (active: boolean) =>
    cn(
      'cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200',
      active
        ? 'border-primary bg-primary/15 text-primary shadow-glow'
        : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
    );

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={chip(!selected)} onClick={() => onSelect(undefined)}>
        All products
      </button>
      {categories?.map((category) => (
        <button
          key={category.id}
          type="button"
          className={chip(selected === category.id)}
          onClick={() => onSelect(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]?.url;
  const price = product.variants.length
    ? Math.min(...product.variants.map((variant) => variant.priceAmount))
    : 0;
  const badge =
    typeof product.attributes?.connectivity === 'string'
      ? product.attributes.connectivity
      : typeof product.attributes?.processor === 'string'
        ? product.attributes.processor.split(' ').slice(0, 2).join(' ')
        : null;

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/60 transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-glow">
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="size-full bg-gradient-to-br from-secondary to-background" />
          )}
          {badge && (
            <span className="absolute left-3 top-3 rounded-md bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-primary backdrop-blur-sm">
              {badge}
            </span>
          )}
        </div>
        <div className="space-y-1.5 p-4">
          {product.brand && (
            <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              {product.brand}
            </p>
          )}
          <p className="font-medium leading-snug transition-colors group-hover:text-primary">
            {product.name}
          </p>
          <p className="font-mono text-sm text-primary">from {formatMoney(price)}</p>
        </div>
      </div>
    </Link>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="space-y-3">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export function HomePage() {
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<string | undefined>();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useStorefrontProducts({
    search: search || undefined,
    categoryId,
    page,
  });

  const products = data?.data ?? [];

  return (
    <div>
      <Hero />

      <div id="catalog" className="container space-y-10 py-14 md:py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Catalog</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-wide md:text-4xl">
              Featured electronics
            </h2>
            <p className="mt-2 max-w-lg text-muted-foreground">
              Filter by category or search by product name, brand, or specification.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <CategoryChips
            selected={categoryId}
            onSelect={(id) => {
              setCategoryId(id);
              setPage(1);
            }}
          />
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search devices, brands, specs…"
              className="pl-9"
            />
          </div>
        </div>

        {isLoading ? (
          <ProductGridSkeleton />
        ) : products.length === 0 ? (
          <EmptyState
            title="No products found"
            description="Try a different search term or clear the category filter."
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Pagination
              page={data?.meta.page ?? 1}
              totalPages={data?.meta.totalPages ?? 1}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
