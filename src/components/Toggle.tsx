const imgVector = 'https://www.figma.com/api/mcp/asset/7d2091e8-180f-43b8-b571-5709d5c78c4e'
const imgVector1 = 'https://www.figma.com/api/mcp/asset/7f452d53-3644-430e-b0e0-9637f1d78af8'

export type ToggleProps = {
  className?: string
  /** When true, the switch is in the “on” position (checkmark visible). */
  on?: boolean
  state?: 'default' | 'disabled' | 'focus'
}

export function Toggle({ className, on = true, state = 'default' }: ToggleProps) {
  const focusShadow = state === 'focus' ? 'shadow-[0px_0px_15px_0px_rgba(0,0,0,0.4)]' : ''

  const trackClass = on
    ? state === 'focus'
      ? `rounded-[20px] bg-[#20842f] ${focusShadow}`
      : state === 'disabled'
        ? 'rounded-[20px] bg-[#d6d7d9]'
        : `rounded-[20px] bg-[#20842f]`
    : state === 'focus'
      ? `rounded-[20px] bg-[#6d6d6f] ${focusShadow}`
      : state === 'disabled'
        ? 'rounded-[20px] bg-[#d6d7d9]'
        : 'rounded-[20px] bg-[#6d6d6f]'

  const knobBorder = on
    ? state === 'disabled'
      ? 'border-[#d6d7d9] bg-white'
      : 'border-[#20842f] bg-white'
    : state === 'disabled'
      ? 'border-[#d6d7d9] bg-[#eff0f2]'
      : 'border-[#6d6d6f] bg-[#eff0f2]'

  return (
    <div
      className={
        className ||
        `relative flex w-[52px] shrink-0 items-center rounded-[20px] ${trackClass}`
      }
      data-name="Toggle"
    >
      {on && <div className="h-[22px] w-[20px] shrink-0" data-name="Little Label" />}
      <div
        className={`relative flex size-[32px] shrink-0 items-center justify-center rounded-[20px] border-2 border-solid ${knobBorder}`}
        data-name="Handle"
      >
        {on && (
          <div className="relative size-[24px] shrink-0" data-name="Icons/status/checkmark">
            <div className="absolute inset-[22.08%_13.33%]" data-name="Vector">
              <img
                alt=""
                className="absolute inset-0 block size-full max-w-none"
                src={state === 'disabled' ? imgVector1 : imgVector}
              />
            </div>
          </div>
        )}
      </div>
      {!on && <div className="h-[22px] w-[20px] shrink-0" data-name="Little Label" />}
    </div>
  )
}
