import type { ReactNode } from 'react'

const imgAlert = 'https://www.figma.com/api/mcp/asset/45e94262-df92-4ef6-a41a-e5c9b4d7e19b'

export type RadioInputProps = {
  className?: string
  displayErrorIcon?: boolean
  errorText?: string
  hintText?: string
  label?: string
  showHintText?: boolean
  state?: 'Default' | 'Hover' | 'Selected' | 'Disabled' | 'DisabledSelected' | 'Error'
  swapControl?: ReactNode | null
}

export function RadioInput({
  className,
  displayErrorIcon = true,
  errorText = 'Error text',
  hintText = 'Hint text goes here',
  label = 'Label',
  showHintText = false,
  state = 'Default',
  swapControl = null,
}: RadioInputProps) {
  const isDisabled = state === 'Disabled' || state === 'DisabledSelected'
  const isSelected = state === 'Selected' || state === 'DisabledSelected'
  const isHover = state === 'Hover'
  const isError = state === 'Error'

  const ringBorder = isError
    ? 'border-[#851109]'
    : isHover
      ? 'border-[#1460aa]'
      : isDisabled
        ? 'border-[#d4d4d4]'
        : 'border-[#cfcfcf]'

  const labelColor = isDisabled ? 'text-[#6d6d6f]' : 'text-black'
  const hintColor = isDisabled ? 'text-[#333]' : 'text-[#6d6d6f]'

  const control = swapControl || (
    <span
      className={`relative flex size-[24px] shrink-0 items-center justify-center rounded-full border-2 ${ringBorder} bg-white`}
      data-name="Radio ring"
    >
      {isSelected && !isDisabled && <span className="size-[10px] rounded-full bg-[#1460aa]" />}
      {isSelected && isDisabled && <span className="size-[10px] rounded-full bg-[#a3a3a3]" />}
    </span>
  )

  return (
    <div className={className || 'flex w-[320px] flex-col gap-[4px]'} data-name="Radio-Input">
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
