"use client";



import { BnbIcon, EthIcon, TronIcon } from "@/components/fintech/chain-icons";

import { useTranslation } from "@/components/i18n/LocaleProvider";

import { UsdcIcon, UsdtIcon } from "@/components/swap/token-icons";

import { TokenChip } from "@/components/swap/TokenChip";

import type { ScanChainId } from "@/lib/chains";

import {

  AMOUNT_PRESETS,

  chainFromReceiveId,

  flipDirection,

  NATIVE_AMOUNT_PRESETS,

  nativeSymbolForChain,

  RECEIVE_OPTIONS,

  receiveIdFromChain,

  SEND_ASSETS,

  type ReceiveTokenId,

  type SwapDirection,

} from "@/lib/swap/config";

import type { SwapAsset } from "@/lib/swap/api";

import { MIN_SCAN_USDT } from "@/lib/security/verifyAddress";

import type { ComponentType } from "react";



const RECEIVE_ICONS: Record<ReceiveTokenId, ComponentType<{ className?: string }>> = {

  trx: TronIcon,

  eth: EthIcon,

  bnb: BnbIcon,

};



const SEND_ICONS: Record<SwapAsset, ComponentType<{ className?: string }>> = {

  usdt: UsdtIcon,

  usdc: UsdcIcon,

};



export type SwapFormState = {

  chain: ScanChainId;

  asset: SwapAsset;

  amount: string;

  receiveAmount: string;

  direction: SwapDirection;

};



type Props = {

  state: SwapFormState;

  onChainChange: (chain: ScanChainId) => void;

  onAssetChange: (asset: SwapAsset) => void;

  onAmountChange: (amount: string) => void;

  onDirectionChange: (direction: SwapDirection) => void;

  maxAmount?: number;

  quoteLabel?: string | null;

  variant?: "light" | "dark";

  disabled?: boolean;

  footer?: React.ReactNode;

};



export function SwapForm({

  state,

  onChainChange,

  onAssetChange,

  onAmountChange,

  onDirectionChange,

  maxAmount = 10000,

  quoteLabel,

  variant = "light",

  disabled,

  footer,

}: Props) {

  const t = useTranslation();

  const receiveId = receiveIdFromChain(state.chain);

  const dark = variant === "dark";

  const isNative = state.direction === "native_to_stable";

  const nativeSymbol = nativeSymbolForChain(state.chain);



  const rowClass = dark

    ? "rounded-2xl bg-background/[0.06] p-4 sm:p-5"

    : "rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] p-4 sm:p-5";



  const inputClass = dark

    ? "w-full bg-transparent text-[28px] font-semibold tracking-tight outline-none placeholder:text-background/20 sm:text-[32px] text-background"

    : "w-full bg-transparent text-[28px] font-semibold tracking-tight outline-none placeholder:text-foreground/20 sm:text-[32px] text-foreground";



  const metaClass = dark ? "text-[11px] text-background/40" : "text-[11px] text-foreground/40";



  const setReceive = (id: ReceiveTokenId) => {

    onChainChange(chainFromReceiveId(id));

  };



  const presets = isNative ? NATIVE_AMOUNT_PRESETS : AMOUNT_PRESETS;



  return (

    <div className="space-y-5">

      <div className="flex flex-wrap items-center justify-between gap-2">

        <p className={`text-[11px] font-medium uppercase tracking-wide ${metaClass}`}>

          {t.swap.network}

        </p>

        <button

          type="button"

          disabled={disabled}

          onClick={() => onDirectionChange(flipDirection(state.direction))}

          className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${

            dark

              ? "bg-background/10 text-background/70 hover:bg-background/15"

              : "border border-foreground/[0.08] text-foreground/55 hover:border-foreground/15"

          }`}

        >

          {isNative ? t.swap.directionToStable : t.swap.directionToNative}

        </button>

      </div>



      <div className="flex flex-wrap gap-2">

        {RECEIVE_OPTIONS.map(({ id, label, symbol }) => {

          const Icon = RECEIVE_ICONS[id];

          const active = receiveId === id;

          return (

            <TokenChip

              key={id}

              label={`${label} · ${symbol}`}

              icon={<Icon className="h-4 w-4" />}

              active={active}

              disabled={disabled}

              variant={variant}

              onClick={() => setReceive(id)}

            />

          );

        })}

      </div>



      <div className={rowClass}>

        <div className="mb-3 flex items-center justify-between">

          <span className={metaClass}>{t.swap.send}</span>

          <span className={metaClass}>{t.swap.balance}: —</span>

        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <input

            type="text"

            inputMode="decimal"

            disabled={disabled}

            value={state.amount}

            onChange={(e) => onAmountChange(e.target.value.replace(/[^0-9.]/g, ""))}

            placeholder="0"

            className={inputClass}

          />

          <div className="flex flex-wrap gap-2">

            {isNative ? (

              <TokenChip

                label={nativeSymbol}

                icon={(() => {

                  const Icon = RECEIVE_ICONS[receiveId];

                  return <Icon className="h-4 w-4" />;

                })()}

                active

                disabled

                variant={variant}

              />

            ) : (

              SEND_ASSETS.map(({ id, label }) => {

                const Icon = SEND_ICONS[id];

                return (

                  <TokenChip

                    key={id}

                    label={label}

                    icon={<Icon />}

                    active={state.asset === id}

                    disabled={disabled}

                    variant={variant}

                    onClick={() => onAssetChange(id)}

                  />

                );

              })

            )}

          </div>

        </div>

        <div className="mt-3 flex flex-wrap gap-2">

          {presets.map((preset) => (

            <button

              key={preset}

              type="button"

              disabled={disabled}

              onClick={() => onAmountChange(String(preset))}

              className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${

                dark

                  ? "bg-background/10 text-background/60 hover:bg-background/15 hover:text-background"

                  : "border border-foreground/[0.08] text-foreground/45 hover:border-foreground/15 hover:text-foreground"

              }`}

            >

              {preset}

            </button>

          ))}

          {!isNative ? (

            <button

              type="button"

              disabled={disabled}

              onClick={() => onAmountChange(String(maxAmount))}

              className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${

                dark

                  ? "bg-background/10 text-background/60 hover:bg-background/15"

                  : "border border-foreground/[0.08] text-foreground/45 hover:border-foreground/15"

              }`}

            >

              {t.swap.max}

            </button>

          ) : null}

        </div>

      </div>



      <div className="flex justify-center">

        <button

          type="button"

          disabled={disabled}

          onClick={() => onDirectionChange(flipDirection(state.direction))}

          aria-label={t.swap.flipDirection}

          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${

            dark ? "bg-background/10 hover:bg-background/15" : "bg-foreground/[0.04] hover:bg-foreground/[0.07]"

          }`}

        >

          <svg

            className={`h-4 w-4 ${dark ? "opacity-50" : "text-foreground/35"}`}

            fill="none"

            viewBox="0 0 24 24"

            stroke="currentColor"

            aria-hidden

          >

            <path

              strokeLinecap="round"

              strokeLinejoin="round"

              strokeWidth={2}

              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"

            />

          </svg>

        </button>

      </div>



      <div className={rowClass}>

        <div className="mb-3 flex items-center justify-between">

          <span className={metaClass}>{t.swap.receive}</span>

          <span className={metaClass}>{t.swap.balance}: —</span>

        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <span

            className={`text-[28px] font-semibold tracking-tight sm:text-[32px] ${

              dark ? "text-background/35" : "text-foreground/30"

            }`}

          >

            {state.receiveAmount || "0"}

          </span>

          <div className="flex flex-wrap gap-2">

            {isNative ? (

              SEND_ASSETS.map(({ id, label }) => {

                const Icon = SEND_ICONS[id];

                return (

                  <TokenChip

                    key={id}

                    label={label}

                    icon={<Icon />}

                    active={state.asset === id}

                    disabled={disabled}

                    variant={variant}

                    onClick={() => onAssetChange(id)}

                  />

                );

              })

            ) : (

              RECEIVE_OPTIONS.map(({ id, symbol }) => {

                const Icon = RECEIVE_ICONS[id];

                return (

                  <TokenChip

                    key={id}

                    label={symbol}

                    icon={<Icon className="h-4 w-4" />}

                    active={receiveId === id}

                    disabled={disabled}

                    variant={variant}

                    onClick={() => setReceive(id)}

                  />

                );

              })

            )}

          </div>

        </div>

        {quoteLabel ? (

          <p className={`mt-3 text-[12px] font-light ${dark ? "text-background/45" : "text-foreground/40"}`}>

            {quoteLabel}

          </p>

        ) : null}

      </div>



      {footer}

    </div>

  );

}



/** Forward: USDT send amount. Reverse: native send amount (USDT receive validated via quote). */

export function parseValidSendAmount(

  direction: SwapDirection,

  amount: string,

  max: number,

  receiveAmount?: string

): number | null {

  const n = parseFloat(amount);

  if (!Number.isFinite(n) || n <= 0) return null;

  if (direction === "stable_to_native") {

    if (n < MIN_SCAN_USDT || n > max) return null;

    return n;

  }

  const recv = receiveAmount ? parseFloat(receiveAmount) : 0;

  if (!Number.isFinite(recv) || recv < MIN_SCAN_USDT || recv > max) return null;

  return n;

}



/** @deprecated use parseValidSendAmount */

export function parseValidAmount(amount: string, max: number): number | null {

  const n = parseFloat(amount);

  if (!Number.isFinite(n) || n < MIN_SCAN_USDT || n > max) return null;

  return n;

}

