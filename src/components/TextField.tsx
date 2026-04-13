import type { ReactNode } from 'react'

const imgVector = 'https://www.figma.com/api/mcp/asset/91c7cbdb-b63d-4d1e-a11a-0461963b922b'
const imgVector1 = 'https://www.figma.com/api/mcp/asset/e477423b-ac39-4f3e-8f94-4a40d1050d20'
const imgVector2 = 'https://www.figma.com/api/mcp/asset/07921912-21df-4ce8-a966-ce2272758ecd'
const imgUnderline = 'https://www.figma.com/api/mcp/asset/94e3652e-f234-4034-a6fd-c8134a236440'
const imgVector3 = 'https://www.figma.com/api/mcp/asset/6bc09bfb-e455-478d-9d5b-d003a10f48c3'
const imgVector4 = 'https://www.figma.com/api/mcp/asset/e8dd9083-1699-4903-8562-87ac1ac00da9'
const imgUnderline1 = 'https://www.figma.com/api/mcp/asset/81c53b83-4d7b-464b-ba85-0f2b9b893df4'
const imgVector5 = 'https://www.figma.com/api/mcp/asset/7cee33ad-57d5-46a5-ab73-cde903f26e2b'
const imgVector6 = 'https://www.figma.com/api/mcp/asset/de29b452-3ad0-40bb-b07c-9c06211d84b2'
const imgVector7 = 'https://www.figma.com/api/mcp/asset/272caacc-5a0b-4f50-9f34-f2f8a3b61d62'
const imgUnderline2 = 'https://www.figma.com/api/mcp/asset/2ad15d02-5f60-4350-873a-d2fcc2bc3d5f'
const imgVector8 = 'https://www.figma.com/api/mcp/asset/740bb950-069a-4ba7-8a4f-55babfc8bea3'
const imgUnderline3 = 'https://www.figma.com/api/mcp/asset/9b272495-9ac7-4ae2-9498-98f1240b8be4'
const imgVector9 = 'https://www.figma.com/api/mcp/asset/69344c68-f737-45c6-b203-880f82875faf'
const imgUnderline4 = 'https://www.figma.com/api/mcp/asset/fea0eba2-9dc5-4f04-a721-8360f6332ff7'

export type TextFieldProps = {
  className?: string
  displayErrorIcon?: boolean
  errorText?: string
  fieldLabel?: string
  hintText?: string
  leftIcon?: ReactNode | null
  placeholderText?: string
  rightIconSwap?: ReactNode | null
  showHintText?: boolean
  showLeftIcon?: boolean
  showRightIcon?: boolean
  state?:
    | 'Default'
    | 'Hover'
    | 'Focused'
    | 'Error'
    | 'Filled'
    | 'Read only'
    | 'Filled - Error'
    | 'Disabled'
    | 'Validating'
    | 'Confirmed'
}

const fontReg = "font-['AC_Nord_Text:Regular',sans-serif] font-normal"
const fontMed = "font-['AC_Nord_Text:Medium',sans-serif] font-semibold"

export function TextField({
  className,
  displayErrorIcon = true,
  errorText = 'Error text',
  fieldLabel = 'Field Label',
  hintText = 'Hint text goes here',
  leftIcon = null,
  placeholderText = 'Placeholder',
  rightIconSwap = null,
  showHintText = false,
  showLeftIcon = true,
  showRightIcon = false,
  state = 'Default',
}: TextFieldProps) {
  const isDefault = state === 'Default'
  const isDisabled = state === 'Disabled'
  const isError = state === 'Error'
  const isErrorOrFilledError = ['Error', 'Filled - Error'].includes(state)
  const isFilled = state === 'Filled'
  const isFilledError = state === 'Filled - Error'
  const isFilledOrConfirmed = ['Filled', 'Confirmed'].includes(state)
  const isFocused = state === 'Focused'
  const isHover = state === 'Hover'
  const isReadOnlyOrFilledOrValidatingOrConfirmedOrFocused = [
    'Read only',
    'Filled',
    'Validating',
    'Confirmed',
    'Focused',
  ].includes(state)
  const isReadOnlyOrValidating = ['Read only', 'Validating'].includes(state)
  const isValidating = state === 'Validating'

  const rootGap = state === 'Read only' ? 'gap-[3px]' : 'gap-[2px]'

  return (
    <div
      className={
        className ||
        `relative flex h-[72px] w-[374px] flex-col items-start ${rootGap} content-stretch`
      }
      data-name="Text Field"
    >
      {isReadOnlyOrFilledOrValidatingOrConfirmedOrFocused && (
        <>
          <div className="relative flex w-full shrink-0 flex-col items-start content-stretch">
            <div className="relative flex w-full shrink-0 items-center gap-[8px] content-stretch" data-name="Input Field State">
              {isReadOnlyOrValidating &&
                showLeftIcon &&
                (leftIcon || (
                  <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                    <div className="absolute inset-[8.33%]">
                      <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector} />
                    </div>
                  </div>
                ))}
              {isReadOnlyOrValidating && (
                <>
                  <div className={`relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap ${fontReg}`}>
                    <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]">
                      {fieldLabel}
                    </p>
                    <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black">
                      {placeholderText}
                    </p>
                  </div>
                  <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                    {state === 'Read only' &&
                      showRightIcon &&
                      (rightIconSwap || (
                        <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                          <div className="absolute inset-[8.2%]">
                            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                          </div>
                        </div>
                      ))}
                    {isValidating && (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/loading-spinner">
                        <div className="absolute inset-[0_0_0_9.86%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector5} />
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
              {isFilledOrConfirmed &&
                showLeftIcon &&
                (leftIcon || (
                  <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                    <div className="absolute inset-[8.33%]">
                      <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                    </div>
                  </div>
                ))}
              {isFilledOrConfirmed && (
                <>
                  <div className={`relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap ${fontReg}`}>
                    <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]">
                      {fieldLabel}
                    </p>
                    <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black">
                      {placeholderText}
                    </p>
                  </div>
                  <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                    {isFilled &&
                      showRightIcon &&
                      (rightIconSwap || (
                        <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                          <div className="absolute inset-[8.2%]">
                            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                          </div>
                        </div>
                      ))}
                    {state === 'Confirmed' && (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/checkmark">
                        <div className="absolute inset-[22.08%_13.33%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector6} />
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
              {isFocused &&
                showLeftIcon &&
                (leftIcon || (
                  <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                    <div className="absolute inset-[8.33%]">
                      <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector7} />
                    </div>
                  </div>
                ))}
              {isFocused && (
                <>
                  <div className={`relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap ${fontReg}`}>
                    <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]">
                      {fieldLabel}
                    </p>
                    <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black">
                      {placeholderText}
                    </p>
                  </div>
                  <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                    {showRightIcon &&
                      (rightIconSwap || (
                        <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                          <div className="absolute inset-[8.2%]">
                            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              )}
            </div>
            {['Filled', 'Confirmed', 'Focused'].includes(state) && (
              <div className="relative h-px w-full shrink-0" data-name="Underline">
                <img
                  alt=""
                  className="absolute inset-0 block size-full max-w-none"
                  src={isFocused ? imgUnderline2 : imgUnderline1}
                />
              </div>
            )}
          </div>
          <div className="relative flex w-full shrink-0 items-start content-stretch" data-name="hint-text-container">
            {showHintText && (
              <p
                className={`relative min-h-px min-w-px flex-[1_0_0] text-[12px] leading-[16px] text-[#6d6d6f] ${fontReg} ${
                  ['Focused', 'Confirmed', 'Filled'].includes(state) ? 'h-[20px]' : ''
                }`}
              >
                {hintText}
              </p>
            )}
          </div>
        </>
      )}
      {['Error', 'Filled - Error', 'Hover', 'Default', 'Disabled'].includes(state) && (
        <div className="relative flex w-full shrink-0 flex-col items-start content-stretch" data-name="Input Field">
          <div className="relative flex w-full shrink-0 items-center gap-[8px] content-stretch" data-name="Input Field State">
            {isErrorOrFilledError &&
              showLeftIcon &&
              (leftIcon || (
                <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                  <div className="absolute inset-[8.33%]">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector2} />
                  </div>
                </div>
              ))}
            {isError && (
              <>
                <div
                  className={`relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-black ${fontMed} text-[16px] leading-[0]`}
                >
                  <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
                </div>
                <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                  {showRightIcon &&
                    (rightIconSwap || (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                        <div className="absolute inset-[8.2%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                        </div>
                      </div>
                    ))}
                </div>
              </>
            )}
            {isFilledError && (
              <>
                <div className={`relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap ${fontReg}`}>
                  <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]">
                    {fieldLabel}
                  </p>
                  <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black">
                    {placeholderText}
                  </p>
                </div>
                <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                  {showRightIcon &&
                    (rightIconSwap || (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                        <div className="absolute inset-[8.2%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                        </div>
                      </div>
                    ))}
                </div>
              </>
            )}
            {isHover &&
              showLeftIcon &&
              (leftIcon || (
                <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                  <div className="absolute inset-[8.33%]">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector8} />
                  </div>
                </div>
              ))}
            {isHover && (
              <>
                <div
                  className={`relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-black ${fontMed} text-[16px] leading-[0]`}
                >
                  <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
                </div>
                <div className="relative flex shrink-0 flex-col items-center p-[16px] content-stretch" data-name="touch target area">
                  {showRightIcon &&
                    (rightIconSwap || (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                        <div className="absolute inset-[8.2%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                        </div>
                      </div>
                    ))}
                </div>
              </>
            )}
            {isDefault &&
              showLeftIcon &&
              (leftIcon || (
                <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                  <div className="absolute inset-[8.33%]">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                  </div>
                </div>
              ))}
            {isDefault && (
              <>
                <div
                  className={`relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-black ${fontMed} text-[16px] leading-[0]`}
                >
                  <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
                </div>
                <div className="relative flex shrink-0 items-center p-[16px] content-stretch" data-name="touch target area">
                  {showRightIcon &&
                    (rightIconSwap || (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                        <div className="absolute inset-[8.2%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                        </div>
                      </div>
                    ))}
                </div>
              </>
            )}
            {isDisabled &&
              showLeftIcon &&
              (leftIcon || (
                <div className="relative size-[24px] shrink-0" data-name="Icons/date-time/calendar">
                  <div className="absolute inset-[8.33%]">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector9} />
                  </div>
                </div>
              ))}
            {isDisabled && (
              <>
                <div
                  className={`relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap text-[#6d6d6f] ${fontMed} text-[16px] leading-[0]`}
                >
                  <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
                </div>
                <div className="relative flex shrink-0 items-end p-[16px] content-stretch" data-name="touch target area">
                  {showRightIcon &&
                    (rightIconSwap || (
                      <div className="relative size-[16px] shrink-0" data-name="Icons/status/info">
                        <div className="absolute inset-[8.2%]">
                          <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                        </div>
                      </div>
                    ))}
                </div>
              </>
            )}
          </div>
          <div className="relative h-px w-full shrink-0" data-name="Underline">
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src={
                isDisabled
                  ? imgUnderline4
                  : isDefault
                    ? imgUnderline1
                    : isHover
                      ? imgUnderline3
                      : isFilledError
                        ? imgUnderline
                        : imgUnderline
              }
            />
          </div>
        </div>
      )}
      {['Hover', 'Default', 'Disabled'].includes(state) && (
        <div className="relative flex w-full shrink-0 items-start content-stretch" data-name="hint-text-container">
          {showHintText && (
            <p className={`relative min-h-px min-w-px flex-[1_0_0] text-[12px] leading-[16px] text-[#6d6d6f] ${fontReg} h-[20px]`}>
              {hintText}
            </p>
          )}
        </div>
      )}
      {isErrorOrFilledError && (
        <div className="relative flex w-full shrink-0 items-center gap-[8px] content-stretch" data-name="Error Text">
          {displayErrorIcon && (
            <div className="relative flex shrink-0 items-start content-stretch" data-name="Icon">
              <div className="relative size-[16px] shrink-0" data-name="Icons/status/alert-circle">
                <div className="absolute inset-[8.33%]">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector3} />
                </div>
              </div>
            </div>
          )}
          <p className={`min-w-0 flex-[1_0_0] text-[12px] leading-[16px] text-[#851109] ${fontReg}`}>{errorText}</p>
        </div>
      )}
    </div>
  )
}
