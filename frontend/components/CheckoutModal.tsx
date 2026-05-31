'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCheckout } from '@/hooks';
import { useCart } from '@/context/useCartContext';
import { CartItem } from '@/types';
import formatters from '@/utils/format';

const checkoutSchema = z.object({
  customerEmail: z
    .string()
    .email('Email inválido')
    .min(1, 'Email é obrigatório'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  items: CartItem[];
}

export function CheckoutModal({
  isOpen,
  onClose,
  total,
  items,
}: CheckoutModalProps): React.ReactNode {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { clearCart } = useCart();
  const { mutate: checkout, isPending } = useCheckout({
    onSuccess: (data) => {
      setSuccessMessage(`Pedido #${data.id.slice(0, 8)} criado com sucesso!`);
      clearCart();
      setTimeout(() => {
        onClose();
        setSuccessMessage('');
      }, 2500);
    },
    onError: (error: Error) => {
      setErrorMessage(
        error.message || 'Erro ao finalizar a compra. Tente novamente.',
      );
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  useEffect(() => {
    if (!isOpen) {
      reset();
      setSuccessMessage('');
      setErrorMessage('');
    }
  }, [isOpen, reset]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const onSubmit = (data: CheckoutFormData): void => {
    setErrorMessage('');
    checkout({
      customerEmail: data.customerEmail,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.price,
      })),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="relative w-full max-w-md animate-slide-up overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="border-b border-slate-100 bg-gradient-to-r from-brand-950 to-brand-800 px-6 py-5 text-white">
          <h2 id="checkout-title" className="font-display text-xl font-bold">
            Finalizar compra
          </h2>
          <p className="mt-1 text-sm text-brand-200">
            Preencha seu e-mail para confirmar o pedido
          </p>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6">
          {successMessage && (
            <div className="mb-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <SuccessIcon />
              <p className="text-sm font-medium">{successMessage}</p>
            </div>
          )}

          {errorMessage && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          <div className="mb-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">Resumo</h3>
            <ul className="mb-3 max-h-36 space-y-2 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-2 text-sm">
                  <span className="truncate text-slate-600">
                    {item.name}{' '}
                    <span className="text-slate-400">× {item.quantity}</span>
                  </span>
                  <span className="shrink-0 font-medium text-slate-900">
                    {formatters.currency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-slate-200 pt-3">
              <span className="font-medium text-slate-600">Total</span>
              <span className="font-display text-xl font-bold text-brand-700">
                {formatters.currency(total)}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                E-mail <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="voce@email.com"
                autoComplete="email"
                {...register('customerEmail')}
                className={`input ${errors.customerEmail ? 'border-red-400 focus:border-red-400 focus:ring-red-500/20' : ''}`}
                aria-invalid={!!errors.customerEmail}
                aria-describedby={errors.customerEmail ? 'email-error' : undefined}
              />
              {errors.customerEmail && (
                <p id="email-error" className="mt-1.5 text-sm text-red-600">
                  {errors.customerEmail.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending || !!successMessage}
              className="btn btn-primary w-full"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Processando...
                </span>
              ) : (
                'Confirmar pedido'
              )}
            </button>

            <button type="button" onClick={onClose} className="btn btn-secondary w-full">
              Cancelar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function SuccessIcon(): React.ReactNode {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden>
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
  );
}
