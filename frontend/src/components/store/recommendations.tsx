import { Link } from 'react-router-dom';
import { useAuth } from '@/providers/auth-provider';
import { useRecommendations } from '@/hooks/use-recommendations';
import { Skeleton } from '@/components/ui/misc';
import { formatMoney } from '@/lib/utils';
import type { Product } from '@/lib/types';

function minPrice(product: Product): number {
  return product.variants.reduce(
    (min, v) => Math.min(min, v.priceAmount),
    product.variants[0]?.priceAmount ?? 0,
  );
}

export function Recommendations({ productId }: { productId: string }) {
  const { user } = useAuth();
  const isCustomer = user?.role === 'CUSTOMER';
  const { data, isLoading } = useRecommendations(productId, isCustomer);

  if (!isCustomer) return null;
  if (!isLoading && (!data || data.length === 0)) return null;

  return (
    <section className="space-y-5 border-t border-border/60 pt-10">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-wide">You may also like</h2>
        <p className="text-sm text-muted-foreground">
          Curated picks based on your browsing history and what similar shoppers purchased.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-5">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="aspect-square rounded-xl" />)
          : data?.map((product) => (
              <Link key={product.id} to={`/products/${product.slug}`} className="group space-y-2">
                <div className="aspect-square overflow-hidden rounded-xl border border-border/60 bg-secondary/20 transition-all group-hover:border-primary/40 group-hover:shadow-glow">
                  {product.images[0]?.url ? (
                    <img
                      src={product.images[0].url}
                      alt={product.name}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="size-full bg-gradient-to-br from-secondary to-background" />
                  )}
                </div>
                <div>
                  <p className="truncate text-sm font-medium group-hover:text-primary">{product.name}</p>
                  <p className="font-mono text-sm text-primary">{formatMoney(minPrice(product))}</p>
                </div>
              </Link>
            ))}
      </div>
    </section>
  );
}
