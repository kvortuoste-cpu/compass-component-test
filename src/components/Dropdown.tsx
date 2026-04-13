import type { ReactNode } from 'react'

const imgVector = 'https://www.figma.com/api/mcp/asset/beb3bbb1-d667-4535-9c66-55807c445f15'
const imgVector1 = 'https://www.figma.com/api/mcp/asset/aa8cfb8a-18df-4175-a25d-3fa5e1ba3021'
const imgUnderline = 'https://www.figma.com/api/mcp/asset/9c1c3da6-e693-4ab1-ae7e-50c001d528a0'
const imgVector2 = 'https://www.figma.com/api/mcp/asset/275c3efa-d49c-415a-a466-f9dc806024c1'
const imgUnderline1 = 'https://www.figma.com/api/mcp/asset/32fb8da7-2f9e-4244-9aae-e8c592d6333e'
const imgVector3 = 'https://www.figma.com/api/mcp/asset/8ac8bf7b-d40d-4cfa-9d7c-9459b8dc3377'
const imgUnderline2 = 'https://www.figma.com/api/mcp/asset/66f09cc5-badd-460e-9d8c-0a70df38cfbd'
const imgVector4 = 'https://www.figma.com/api/mcp/asset/45e94262-df92-4ef6-a41a-e5c9b4d7e19b'
const imgVector5 = 'https://www.figma.com/api/mcp/asset/1bc9ed97-fc60-4573-865d-0808c9995654'
const imgUnderline3 = 'https://www.figma.com/api/mcp/asset/d06e9af0-8ac8-4e92-955c-a95c7dc2246a'
const imgUnderline4 = 'https://www.figma.com/api/mcp/asset/c715ba3c-fceb-4da7-ba0f-b468a8587106'
const imgVector6 = 'https://www.figma.com/api/mcp/asset/51fd4a77-f077-4848-b12d-edf0b23507c5'
const imgVector7 = 'https://www.figma.com/api/mcp/asset/596dd1dc-86cf-4dc7-bf65-a75a798f8e21'
const imgUnderline5 = 'https://www.figma.com/api/mcp/asset/1d858946-4508-448d-abcd-085a6b2f6236'
const imgVector8 = 'https://www.figma.com/api/mcp/asset/91d40f96-e281-4778-92bb-26701f397e48'
const imgUnderline6 = 'https://www.figma.com/api/mcp/asset/ce18469c-78b0-4550-b52d-b381443099f6'

export type DropdownProps = {
  className?: string
  displayErrorIcon?: boolean
  errorText?: string
  fieldLabel?: string
  hintText?: string
  leftLabelIcon?: ReactNode | null
  response?: string
  showHintText?: boolean
  showIcon?: boolean
  state?:
    | 'Default'
    | 'Active'
    | 'Error'
    | 'Read only'
    | 'Filled'
    | 'Filled - Error'
    | 'Hover'
    | 'Disabled'
    | 'Active_Selected'
}

export function Dropdown({
  className,
  displayErrorIcon = true,
  errorText = 'Error text',
  fieldLabel = 'Field Label',
  hintText = 'Hint text goes here',
  leftLabelIcon = null,
  response = 'Selected item',
  showHintText = false,
  showIcon = true,
  state = 'Default',
}: DropdownProps) {
  const isActive = state === 'Active'
  const isActiveSelected = state === 'Active_Selected'
  const isActiveSelectedOrFilledOrFilledError = ['Active_Selected', 'Filled', 'Filled - Error'].includes(state)
  const isDefaultOrError = ['Default', 'Error'].includes(state)
  const isDisabled = state === 'Disabled'
  const isErrorOrFilledError = ['Error', 'Filled - Error'].includes(state)
  const isFilled = state === 'Filled'
  const isHover = state === 'Hover'
  const isHoverOrActive = ['Hover', 'Active'].includes(state)
  const isReadOnly = state === 'Read only'

  const rootLayout =
    className ||
    `content-stretch relative flex h-[72px] flex-col items-start ${
      isReadOnly ? 'w-[374px] gap-[3px]' : ['Error', 'Active_Selected', 'Filled', 'Filled - Error'].includes(state) ? 'w-[374px] gap-[2px]' : 'w-[375px] gap-[2px]'
    }`

  return (
    <div className={rootLayout}>
      <div className="relative flex w-full shrink-0 flex-col items-start" data-name="Input Field">
        <div className="relative flex w-full shrink-0 items-center gap-[8px]" data-name="Input Field State">
          {['Default', 'Filled'].includes(state) &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74294" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74294;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector} />
                </div>
              </div>
            ))}
          {isErrorOrFilledError &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74314" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74314;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector3} />
                </div>
              </div>
            ))}
          {isDefaultOrError && (
            <>
              <div className="relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap font-['AC_Nord_Text:Medium',sans-serif] text-[16px] font-semibold leading-[0] text-black">
                <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
              </div>
              <div className="relative flex shrink-0 items-center justify-center p-[12px]" data-name="touch target area">
                <div className="relative size-[24px] shrink-0" data-name="Icons/arrows/arrow-sort-down">
                  <div className="absolute inset-[39.58%_29.17%]" data-name="Vector">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                  </div>
                </div>
              </div>
            </>
          )}
          {['Active_Selected', 'Active'].includes(state) &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74326" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74326;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector5} />
                </div>
              </div>
            ))}
          {isActiveSelectedOrFilledOrFilledError && (
            <>
              <div className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap font-['AC_Nord_Text:Regular',sans-serif] font-normal" data-name="Inputs">
                <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]" data-node-id="17:74328">
                  {fieldLabel}
                </p>
                <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black" data-node-id="17:74329">
                  {response}
                </p>
              </div>
              <div className="relative flex shrink-0 items-center justify-center p-[12px]" data-name="touch target area">
                <div className="relative size-[24px] shrink-0" data-name="Icons/arrows/arrow-sort-down">
                  <div className="absolute inset-[39.58%_29.17%]" data-name="Vector">
                    <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                  </div>
                </div>
              </div>
            </>
          )}
          {isHover &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74304" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74304;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector2} />
                </div>
              </div>
            ))}
          {isHoverOrActive && (
            <>
              <div className="relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap font-['AC_Nord_Text:Medium',sans-serif] text-[16px] font-semibold leading-[0] text-black" data-node-id="17:74305">
                <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
              </div>
              <div className="relative flex shrink-0 items-center justify-center p-[12px]" data-name="touch target area">
                {isHover && (
                  <div className="relative size-[24px] shrink-0" data-node-id="17:74307" data-name="Icons/arrows/arrow-sort-down">
                    <div className="absolute inset-[39.58%_29.17%]" data-node-id="I17:74307;2:1688" data-name="Vector">
                      <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                    </div>
                  </div>
                )}
                {isActive && (
                  <div className="relative size-[24px] shrink-0" data-node-id="17:74386" data-name="Icons/arrows/arrow-sort-up">
                    <div className="absolute inset-[39.58%_29.17%]" data-node-id="I17:74386;2:1690" data-name="Vector">
                      <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector8} />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
          {isReadOnly &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74350" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74350;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector6} />
                </div>
              </div>
            ))}
          {isReadOnly && (
            <>
              <div className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start whitespace-nowrap font-['AC_Nord_Text:Regular',sans-serif] font-normal" data-name="Inputs">
                <p className="relative w-full shrink-0 overflow-hidden text-[12px] leading-[16px] text-ellipsis text-[#6d6d6f]" data-node-id="17:74352">
                  {fieldLabel}
                </p>
                <p className="relative w-full shrink-0 overflow-hidden text-[16px] leading-[20px] text-ellipsis text-black" data-node-id="17:74353">
                  {response}
                </p>
              </div>
              <div className="size-[48px] shrink-0" data-node-id="17:74354" data-name="touch target area" />
            </>
          )}
          {isDisabled &&
            showIcon &&
            (leftLabelIcon || (
              <div className="relative size-[24px] shrink-0" data-node-id="17:74374" data-name="Icons/date-time/calendar">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74374;2:1575" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector7} />
                </div>
              </div>
            ))}
          {isDisabled && (
            <>
              <div className="relative flex h-[20px] min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis whitespace-nowrap font-['AC_Nord_Text:Medium',sans-serif] text-[16px] font-semibold leading-[0] text-[#6d6d6f]" data-node-id="17:74375">
                <p className="overflow-hidden text-[16px] leading-[20px] text-ellipsis">{fieldLabel}</p>
              </div>
              <div className="size-[48px] shrink-0" data-node-id="17:74376" data-name="touch target area" />
            </>
          )}
        </div>
        {['Default', 'Hover', 'Error', 'Active_Selected', 'Filled', 'Filled - Error', 'Disabled', 'Active'].includes(state) && (
          <div className="relative h-px w-full shrink-0" data-name="Underline">
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src={
                isActive
                  ? imgUnderline6
                  : isDisabled
                    ? imgUnderline5
                    : isFilled
                      ? imgUnderline4
                      : isActiveSelected
                        ? imgUnderline3
                        : isErrorOrFilledError
                          ? imgUnderline2
                          : isHover
                            ? imgUnderline1
                            : imgUnderline
              }
            />
          </div>
        )}
      </div>
      {['Default', 'Hover', 'Filled', 'Disabled', 'Active'].includes(state) && (
        <div className={`relative flex w-full shrink-0 items-start ${isFilled ? 'justify-end' : 'h-[16px]'}`} data-name="Hint Text container">
          {['Default', 'Hover', 'Active'].includes(state) && showHintText && (
            <p className="relative min-h-px min-w-px flex-[1_0_0] self-stretch font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#6d6d6f]" data-node-id="17:74300">
              {hintText}
            </p>
          )}
          {isFilled && showHintText && (
            <p className="relative min-h-px min-w-px flex-[1_0_0] font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#6d6d6f]" data-node-id="17:74346">
              {hintText}
            </p>
          )}
          {isDisabled && showHintText && (
            <p className="relative min-h-px min-w-px flex-[1_0_0] self-stretch font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#333]" data-node-id="17:74379">
              {hintText}
            </p>
          )}
        </div>
      )}
      {isErrorOrFilledError && (
        <div className="relative flex w-full shrink-0 items-center gap-[8px]" data-name="Error text">
          {displayErrorIcon && (
            <div className="relative flex shrink-0 items-start" data-node-id="17:74320" data-name="Icon">
              <div className="relative size-[16px] shrink-0" data-node-id="17:74321" data-name="Icons/status/alert-circle">
                <div className="absolute inset-[8.33%]" data-node-id="I17:74321;2:1144" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                </div>
              </div>
            </div>
          )}
          <p className="relative min-h-px min-w-px flex-[1_0_0] font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#851109]" data-node-id="17:74322">
            {errorText}
          </p>
        </div>
      )}
      {['Active_Selected', 'Read only'].includes(state) && (
        <div className="relative flex w-full shrink-0 items-start" data-name="Hint text container">
          {isActiveSelected && showHintText && (
            <p className="relative min-h-px min-w-px flex-[1_0_0] font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[16px] text-[#6d6d6f]" data-node-id="17:74334">
              {hintText}
            </p>
          )}
          {isReadOnly && showHintText && (
            <div className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center font-['AC_Nord_Text:Regular',sans-serif] text-[12px] font-normal leading-[0] text-[#6d6d6f]" data-node-id="17:74356">
              <p className="leading-[16px]">{hintText}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
