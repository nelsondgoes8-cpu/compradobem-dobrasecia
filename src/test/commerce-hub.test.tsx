import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { CommerceHub } from '@/components/shop/CommerceHub';
import { CartProvider, useCart } from '@/lib/cart';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
}));

function CartState() {
  const { items } = useCart();
  return <output data-testid="cart-state">{JSON.stringify(items)}</output>;
}

describe('Commerce selection', () => {
  it('keeps the Christmas selection from chat through the fitting preview and cart', () => {
    render(<CartProvider><CommerceHub /><CartState /></CartProvider>);
    fireEvent.click(screen.getByRole('tab', { name: 'Chat Commerce' }));
    fireEvent.click(screen.getByRole('button', { name: 'Quero Natal' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Provador virtual' }));
    fireEvent.click(screen.getByRole('button', { name: 'GG' }));
    fireEvent.click(screen.getByRole('button', { name: 'Adicionar ao carrinho' }));
    const items = JSON.parse(screen.getByTestId('cart-state').textContent ?? '[]') as { productId: string; size: string; qty: number }[];
    expect(items).toEqual([expect.objectContaining({ productId: 'copo-natal', size: 'GG', qty: 1 })]);
  });

  it('adds the selected Marvel concept from the live preview without replacing it with a default product', () => {
    render(<CartProvider><CommerceHub /><CartState /></CartProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Selecionar #CamisetaNoCopo — Heróis Marvel (conceito)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Adicionar ao carrinho' }));
    const items = JSON.parse(screen.getByTestId('cart-state').textContent ?? '[]') as { productId: string }[];
    expect(items.at(0)?.productId).toBe('copo-herois');
  });
});