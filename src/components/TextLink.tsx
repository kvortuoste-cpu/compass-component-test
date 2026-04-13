import type { ReactNode } from 'react'

const imgVector = 'https://www.figma.com/api/mcp/asset/5a56bd82-d9ec-475b-b59c-cc9fe753589e'
const imgVector1 = 'https://www.figma.com/api/mcp/asset/7d00d7b0-ebe7-4526-a3f1-3f1e0bb692cb'
const imgVector2 = 'https://www.figma.com/api/mcp/asset/b7e62f71-de09-432e-ae20-37f1ab4e2e69'
const imgVector3 = 'https://www.figma.com/api/mcp/asset/79c99e4e-544c-469c-95b7-3aafd0681d8b'
const imgVector4 = 'https://www.figma.com/api/mcp/asset/a9780386-dcc6-4343-a296-94c36f837591'
const imgVector5 = 'https://www.figma.com/api/mcp/asset/a236ceb4-d7e6-49e8-be2b-a3b2153535b9'
const imgVector6 = 'https://www.figma.com/api/mcp/asset/69906c1a-ffca-408c-a4a8-e6589cd1d9e6'
const imgVector7 = 'https://www.figma.com/api/mcp/asset/70dcd872-4063-4af7-89c7-cd2487a41214'
const imgVector8 = 'https://www.figma.com/api/mcp/asset/6eab2cdd-3ff5-4c61-896f-9f0ed5512496'

export type TextLinkProps = {
  className?: string
  label?: string
  size?: 'Standard' | 'Small'
  state?: 'Default' | 'Hover' | 'Pressed' | 'Disabled'
  swapLeft?: ReactNode | null
  swapRight?: ReactNode | null
  type?: 'No icon' | 'Left Icon' | 'Right Icon' | 'Persistent Underline' | 'List Link'
}

export function TextLink({
  className,
  label = 'Text link',
  size = 'Standard',
  state = 'Default',
  swapLeft = null,
  swapRight = null,
  type = 'No icon',
}: TextLinkProps) {
  const isListLink = type === 'List Link'
  const isSmallAndLeftIconAndHover = size === 'Small' && type === 'Left Icon' && state === 'Hover'
  const isSmallAndListLinkAndDefault = size === 'Small' && type === 'List Link' && state === 'Default'
  const isSmallAndListLinkAndDisabled = size === 'Small' && type === 'List Link' && state === 'Disabled'
  const isSmallAndListLinkAndHover = size === 'Small' && type === 'List Link' && state === 'Hover'
  const isSmallAndListLinkAndPressed = size === 'Small' && type === 'List Link' && state === 'Pressed'
  const isSmallAndNoIconAndDefault = size === 'Small' && type === 'No icon' && state === 'Default'
  const isSmallAndNoIconAndDisabled = size === 'Small' && type === 'No icon' && state === 'Disabled'
  const isSmallAndNoIconAndHover = size === 'Small' && type === 'No icon' && state === 'Hover'
  const isSmallAndNoIconAndPressed = size === 'Small' && type === 'No icon' && state === 'Pressed'
  const isSmallAndPersistentUnderlineAndDefault =
    size === 'Small' && type === 'Persistent Underline' && state === 'Default'
  const isSmallAndPersistentUnderlineAndDisabled =
    size === 'Small' && type === 'Persistent Underline' && state === 'Disabled'
  const isSmallAndPersistentUnderlineAndHover =
    size === 'Small' && type === 'Persistent Underline' && state === 'Hover'
  const isSmallAndPersistentUnderlineAndPressed =
    size === 'Small' && type === 'Persistent Underline' && state === 'Pressed'
  const isSmallAndRightIconAndHover = size === 'Small' && type === 'Right Icon' && state === 'Hover'
  const isStandardAndLeftIconAndHover = size === 'Standard' && type === 'Left Icon' && state === 'Hover'
  const isStandardAndListLinkAndDefault = size === 'Standard' && type === 'List Link' && state === 'Default'
  const isStandardAndListLinkAndDisabled = size === 'Standard' && type === 'List Link' && state === 'Disabled'
  const isStandardAndListLinkAndHover = size === 'Standard' && type === 'List Link' && state === 'Hover'
  const isStandardAndListLinkAndPressed = size === 'Standard' && type === 'List Link' && state === 'Pressed'
  const isStandardAndNoIconAndDisabled = size === 'Standard' && type === 'No icon' && state === 'Disabled'
  const isStandardAndNoIconAndHover = size === 'Standard' && type === 'No icon' && state === 'Hover'
  const isStandardAndNoIconAndPressed = size === 'Standard' && type === 'No icon' && state === 'Pressed'
  const isStandardAndPersistentUnderlineAndDefault =
    size === 'Standard' && type === 'Persistent Underline' && state === 'Default'
  const isStandardAndPersistentUnderlineAndDisabled =
    size === 'Standard' && type === 'Persistent Underline' && state === 'Disabled'
  const isStandardAndPersistentUnderlineAndHover =
    size === 'Standard' && type === 'Persistent Underline' && state === 'Hover'
  const isStandardAndPersistentUnderlineAndPressed =
    size === 'Standard' && type === 'Persistent Underline' && state === 'Pressed'
  const isStandardAndRightIconAndHover = size === 'Standard' && type === 'Right Icon' && state === 'Hover'

  const rootLayout =
    className ||
    `content-stretch flex relative ${
      isListLink
        ? 'w-[280px] items-start justify-between'
        : size === 'Small' && ['No icon', 'Persistent Underline'].includes(type)
          ? 'items-center justify-center gap-[4px]'
          : ['Right Icon', 'Left Icon'].includes(type)
            ? 'items-center justify-center'
            : 'items-center justify-center gap-[6px]'
    }`

  return (
    <div className={rootLayout}>
      {['Right Icon', 'Left Icon', 'List Link'].includes(type) && (
        <div
          className={`content-stretch flex items-center relative ${
            isListLink
              ? 'min-h-px min-w-px flex-[1_0_0]'
              : size === 'Small' && ['Left Icon', 'Right Icon'].includes(type)
                ? 'shrink-0 justify-center gap-[4px]'
                : 'shrink-0 justify-center gap-[6px]'
          }`}
        >
          {type === 'Left Icon' &&
            state === 'Default' &&
            (swapLeft || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:699" data-name="Icons/arrows/chevron-left">
                <div
                  className="absolute bottom-[16.72%] left-1/4 right-[38.43%] top-[20.83%]"
                  data-node-id="I17:699;2:1695"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector2} />
                </div>
              </div>
            ))}
          {size === 'Standard' && state === 'Default' && ['Right Icon', 'Left Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
              data-node-id="17:690"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {type === 'Left Icon' &&
            state === 'Disabled' &&
            (swapLeft || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:704" data-name="Icons/arrows/chevron-left">
                <div
                  className="absolute bottom-[16.72%] left-1/4 right-[38.43%] top-[20.83%]"
                  data-node-id="I17:704;2:1695"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector3} />
                </div>
              </div>
            ))}
          {size === 'Standard' && state === 'Disabled' && ['Right Icon', 'Left Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
              data-node-id="17:695"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {size === 'Small' && state === 'Default' && ['Left Icon', 'Right Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
              data-node-id="17:736"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {type === 'Right Icon' &&
            state === 'Default' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:691" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:691;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector} />
                </div>
              </div>
            ))}
          {size === 'Small' && state === 'Disabled' && ['Left Icon', 'Right Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
              data-node-id="17:741"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {type === 'Right Icon' &&
            state === 'Disabled' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:696" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:696;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                </div>
              </div>
            ))}
          {type === 'Left Icon' &&
            state === 'Pressed' &&
            (swapLeft || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:776" data-name="Icons/arrows/chevron-left">
                <div
                  className="absolute bottom-[16.72%] left-1/4 right-[38.43%] top-[20.83%]"
                  data-node-id="I17:776;2:1695"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector7} />
                </div>
              </div>
            ))}
          {size === 'Standard' && state === 'Pressed' && ['Right Icon', 'Left Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
              data-node-id="17:772"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {size === 'Small' && state === 'Pressed' && ['Left Icon', 'Right Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
              data-node-id="17:811"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {type === 'Right Icon' &&
            state === 'Pressed' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:773" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:773;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector6} />
                </div>
              </div>
            ))}
          {isStandardAndRightIconAndHover && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
              data-node-id="17:710"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {isStandardAndRightIconAndHover &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:711" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:711;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                </div>
              </div>
            ))}
          {isStandardAndLeftIconAndHover &&
            (swapLeft || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:730" data-name="Icons/arrows/chevron-left">
                <div
                  className="absolute bottom-[16.72%] left-1/4 right-[38.43%] top-[20.83%]"
                  data-node-id="I17:730;2:1695"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector5} />
                </div>
              </div>
            ))}
          {isStandardAndLeftIconAndHover && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
              data-node-id="17:731"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndLeftIconAndHover &&
            (swapLeft || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:805" data-name="Icons/arrows/chevron-left">
                <div
                  className="absolute bottom-[16.72%] left-1/4 right-[38.43%] top-[20.83%]"
                  data-node-id="I17:805;2:1695"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector8} />
                </div>
              </div>
            ))}
          {size === 'Small' && state === 'Hover' && ['Left Icon', 'Right Icon'].includes(type) && (
            <div
              className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
              data-node-id="17:806"
            >
              <p className="leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndRightIconAndHover &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:817" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:817;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                </div>
              </div>
            ))}
          {isStandardAndListLinkAndDefault && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[16px] font-bold leading-[0] text-[#1460aa]"
              data-node-id="17:825"
            >
              <p className="text-[16px] leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndListLinkAndDefault && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[14px] font-bold leading-[0] text-[#1460aa]"
              data-node-id="17:830"
            >
              <p className="text-[14px] leading-[20px]">{label}</p>
            </div>
          )}
          {isStandardAndListLinkAndHover && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[16px] font-bold leading-[0] text-[#003d78]"
              data-node-id="17:835"
            >
              <p className="text-[16px] leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndListLinkAndHover && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[14px] font-bold leading-[0] text-[#003d78]"
              data-node-id="17:840"
            >
              <p className="text-[14px] leading-[20px]">{label}</p>
            </div>
          )}
          {isStandardAndListLinkAndPressed && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[16px] font-bold leading-[0] text-[#002345]"
              data-node-id="17:845"
            >
              <p className="text-[16px] leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndListLinkAndPressed && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[14px] font-bold leading-[0] text-[#002345]"
              data-node-id="17:850"
            >
              <p className="text-[14px] leading-[20px]">{label}</p>
            </div>
          )}
          {isStandardAndListLinkAndDisabled && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[16px] font-bold leading-[0] text-[#6d6d6f]"
              data-node-id="17:855"
            >
              <p className="text-[16px] leading-[20px]">{label}</p>
            </div>
          )}
          {isSmallAndListLinkAndDisabled && (
            <div
              className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col justify-center overflow-hidden text-ellipsis text-[14px] font-bold leading-[0] text-[#6d6d6f]"
              data-node-id="17:860"
            >
              <p className="text-[14px] leading-[20px]">{label}</p>
            </div>
          )}
        </div>
      )}
      {isListLink && (
        <div
          className="content-stretch flex shrink-0 items-center pl-[6px] pt-[2px] relative"
          data-name="Chevron"
        >
          {type === 'List Link' &&
            state === 'Default' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:827" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:827;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector} />
                </div>
              </div>
            ))}
          {type === 'List Link' &&
            state === 'Hover' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:837" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:837;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector4} />
                </div>
              </div>
            ))}
          {type === 'List Link' &&
            state === 'Pressed' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:847" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:847;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector6} />
                </div>
              </div>
            ))}
          {type === 'List Link' &&
            state === 'Disabled' &&
            (swapRight || (
              <div className="relative size-[16px] shrink-0" data-node-id="17:857" data-name="Icons/arrows/chevron-right">
                <div
                  className="absolute inset-[20.83%_30.09%_16.72%_33.33%]"
                  data-node-id="I17:857;2:1698"
                  data-name="Vector"
                >
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector1} />
                </div>
              </div>
            ))}
        </div>
      )}
      {size === 'Standard' && type === 'No icon' && state === 'Default' && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
          data-node-id="17:681"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isStandardAndNoIconAndDisabled && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
          data-node-id="17:685"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isStandardAndNoIconAndHover && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
          data-node-id="17:714"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isStandardAndPersistentUnderlineAndHover && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
          data-node-id="17:718"
        >
          <p className="[text-decoration-skip-ink:none] leading-[22px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isStandardAndPersistentUnderlineAndDefault && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
          data-node-id="17:722"
        >
          <p className="[text-decoration-skip-ink:none] leading-[22px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isStandardAndPersistentUnderlineAndDisabled && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
          data-node-id="17:726"
        >
          <p className="[text-decoration-skip-ink:none] leading-[22px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isSmallAndNoIconAndDefault && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
          data-node-id="17:755"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isSmallAndNoIconAndDisabled && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
          data-node-id="17:759"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isStandardAndNoIconAndPressed && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
          data-node-id="17:763"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isStandardAndPersistentUnderlineAndPressed && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[16px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
          data-node-id="17:767"
        >
          <p className="[text-decoration-skip-ink:none] leading-[22px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isSmallAndNoIconAndHover && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
          data-node-id="17:781"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isSmallAndPersistentUnderlineAndHover && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#003d78]"
          data-node-id="17:785"
        >
          <p className="[text-decoration-skip-ink:none] leading-[20px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isSmallAndPersistentUnderlineAndDefault && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#1460aa]"
          data-node-id="17:789"
        >
          <p className="[text-decoration-skip-ink:none] leading-[20px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isSmallAndPersistentUnderlineAndDisabled && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#6d6d6f]"
          data-node-id="17:793"
        >
          <p className="[text-decoration-skip-ink:none] leading-[20px] underline decoration-solid">{label}</p>
        </div>
      )}
      {isSmallAndNoIconAndPressed && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
          data-node-id="17:797"
        >
          <p className="leading-[20px]">{label}</p>
        </div>
      )}
      {isSmallAndPersistentUnderlineAndPressed && (
        <div
          className="relative flex shrink-0 flex-col justify-center text-center text-[14px] font-bold leading-[0] whitespace-nowrap text-[#002345]"
          data-node-id="17:801"
        >
          <p className="[text-decoration-skip-ink:none] leading-[20px] underline decoration-solid">{label}</p>
        </div>
      )}
    </div>
  )
}
