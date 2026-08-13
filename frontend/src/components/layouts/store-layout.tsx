import { Link, NavLink, Outlet } from 'react-router-dom';
import { ShoppingCart, User2, LayoutDashboard, Cpu, Zap } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/providers/auth-provider';
import { Button } from '@/components/ui/button';
import { ChatPanel } from '@/components/ai/chat-panel';
import { cn } from '@/lib/utils';

export function StoreLayout() {
  const { data: cart } = useCart();
  const { user } = useAuth();
  const count = cart?.itemCount ?? 0;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="border-b border-primary/20 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container flex items-center justify-center gap-2 py-2 text-xs font-medium tracking-wide text-muted-foreground">
          <Zap className="size-3.5 text-primary" />
          <span>Free express shipping on orders over $99 · Extended warranty available · New tech drops weekly</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/60 glass-panel">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl tech-gradient text-primary-foreground shadow-glow transition-transform duration-200 group-hover:scale-105">
              <Cpu className="size-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-wider">
              VOLT<span className="text-primary">GRID</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <NavLink to="/" className={navClass} end>
              Store
            </NavLink>
            {user && (
              <NavLink to="/account" className={navClass}>
                My Orders
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-2">
            {user?.role === 'ADMIN' && (
              <Button asChild variant="ghost" size="sm">
                <Link to="/admin">
                  <LayoutDashboard className="size-4" /> Admin
                </Link>
              </Button>
            )}
            <Button asChild variant="ghost" size="icon" className="relative rounded-xl">
              <Link to="/cart" aria-label="Cart">
                <ShoppingCart className="size-5" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {count}
                  </span>
                )}
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="rounded-lg">
              <Link to={user ? '/account' : '/login'}>
                <User2 className="size-4" />
                {user ? 'Account' : 'Sign in'}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-auto border-t border-border/60 bg-card/50">
        <div className="container grid gap-8 py-12 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <p className="font-display text-2xl font-bold tracking-wider">
              VOLT<span className="text-primary">GRID</span>
            </p>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Your destination for cutting-edge electronics — from flagship smartphones and ultrabooks
              to studio-grade audio and smart home gear. Specs you can trust, shipping you can track.
            </p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Support</p>
            <p>30-day returns · 2-year warranty on select items</p>
            <p className="pt-4 text-xs">
              © {new Date().getFullYear()} VoltGrid · Powering your next upgrade
            </p>
          </div>
        </div>
      </footer>

      <ChatPanel />
    </div>
  );
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative text-muted-foreground transition-colors hover:text-primary',
    isActive && 'text-primary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-primary after:shadow-glow',
  );
