import type { ReactNode } from 'react'

const imgAlert = 'https://www.figma.com/api/mcp/asset/45e94262-df92-4ef6-a41a-e5c9b4d7e19b'

export type CheckboxInputProps = {
  className?: string
  displayErrorIcon?: boolean
  errorText?: string
  hintText?: string
  label?: string
  showHintText?: boolean
  /** Presentational state for the design matrix (not wired to real input). */
  state?: 'Default' | 'Hover' | 'Selected' | 'Disabled' | 'DisabledSelected' | 'Error'
  /** Optional swap for the leading control graphic. */
  swapControl?: ReactNode | null
}

function Checkmark({ className, stroke = 'white' }: { className?: string; stroke?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path
        d="M1 5.2L4.4 8.6L11 1"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CheckboxInput({
  className,
  displayErrorIcon = true,
  errorText = 'Error text',
  hintText = 'Hint text goes here',
  label = 'Label',
  showHintText = false,
  state = 'Default',
  swapControl = null,
}: CheckboxInputProps) {
  const isDisabled = state === 'Disabled' || state === 'DisabledSelected'
  const isSelected = state === 'Selected' || state === 'DisabledSelected'
  const isHover = state === 'Hover'
  const isError = state === 'Error'

  const boxBorder = isError
    ? 'border-[#851109]'
    : isHover
      ? 'border-[#1460aa]'
      : isDisabled
        ? 'border-[#d4d4d4]'
        : 'border-[#cfcfcf]'

  const boxBg =
    isSelected && !isDisabled
      ? 'bg-[#1460aa]'
      : isSelected && isDisabled
        ? 'bg-[#d4d4d4]'
        : 'bg-white'

  const labelColor = isDisabled ? 'text-[#6d6d6f]' : 'text-black'
  const hintColor = isDisabled ? 'text-[#333]' : 'text-[#6d6d6f]'

  const control = swapControl || (
    <span
      className={`relative flex size-[24px] shrink-0 items-center justify-center rounded-[2px] border-2 ${boxBorder} ${boxBg}`}
      data-name="Checkbox box"
    >
      {isSelected && !isDisabled && <Checkmark className="size-[12px]" />}
      {isSelected && isDisabled && <Checkmark className="size-[12px]" stroke="#6d6d6f" />}
    </span>
  )

  return (
    <div className={className || 'flex w-[320px] flex-col gap-[4px]'} data-name="Checkbox-Input">
      <div className="flex items-start gap-[8px]" data-name="Row">
        {control}
        <div className="flex min-w-0 flex-1 flex-col gap-[2px] pt-[2px]" data-name="Label stack">
          <p className={`font-['AC_Nord_Text:Medium',sans-serif] text-[16px] font-semibold leading-[20px] ${labelColor}`}>{label}</p>
          {showHintText && (
            <p className={`font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] ${hintColor}`}>{hintText}</p>
          )}
        </div>
      </div>
      {isError && (
        <div className="flex items-center gap-[8px] pl-[32px]" data-name="Error text">
          {displayErrorIcon && (
            <span className="relative size-[16px] shrink-0" data-name="Icons/status/alert-circle">
              <span className="absolute inset-[8.33%]">
                <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgAlert} />
              </span>
            </span>
          )}
          <p className="min-w-0 flex-1 font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#851109]">
            {errorText}
          </p>
        </div>
      )}
    </div>
  )
}
