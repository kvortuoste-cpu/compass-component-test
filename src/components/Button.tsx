import type { ReactNode } from 'react'

const imgEllipse3 = "https://www.figma.com/api/mcp/asset/bc675505-e54b-49c1-9eaa-b5d7a085228e";
const imgVector = "https://www.figma.com/api/mcp/asset/2737790d-315a-436e-9aa7-3826fc72f2d4";
const imgVector1 = "https://www.figma.com/api/mcp/asset/46cc4332-0707-49a0-a3ae-368306aa001b";
const imgVector2 = "https://www.figma.com/api/mcp/asset/9f44c1a7-80d7-41e8-a1c2-050f57050fc1";
const imgVector3 = "https://www.figma.com/api/mcp/asset/f67fe2da-0af5-4c72-a731-9377aea8a204";
const imgVector4 = "https://www.figma.com/api/mcp/asset/d696eda7-bed8-43fd-94a2-8652869adab9";
const imgVector5 = "https://www.figma.com/api/mcp/asset/cbc71ea4-fcd8-403c-8f63-fb3a799fbd2a";
const imgVector6 = "https://www.figma.com/api/mcp/asset/f54b4f72-a817-4c16-82dc-41ff1b907bd3";
const imgVector7 = "https://www.figma.com/api/mcp/asset/45a133a5-d4e6-4ad8-b1e3-78910586ea61";
const imgEllipse2 = "https://www.figma.com/api/mcp/asset/2d8cd993-f5b6-4e2b-96d0-60b31b33d7bc";
const imgVector8 = "https://www.figma.com/api/mcp/asset/4ff47f8c-8217-4f37-aad9-1c3eb337e74b";
const imgVector9 = "https://www.figma.com/api/mcp/asset/a62bec6b-63d8-466e-a9a6-fd1a56129134";
const imgVector10 = "https://www.figma.com/api/mcp/asset/d69e5f13-beae-4dd9-8bfa-5b6ccede572a";
const imgVector11 = "https://www.figma.com/api/mcp/asset/c400c392-dd10-49d8-8ecd-41a51e96d27b";
const imgVector12 = "https://www.figma.com/api/mcp/asset/be9d5da5-462f-441d-a1e0-c2cd45a65b6e";
const imgEllipse4 = "https://www.figma.com/api/mcp/asset/af16067d-79e4-4e6e-81ea-9e2b22cb3ef7";
const imgVector13 = "https://www.figma.com/api/mcp/asset/acf29b0c-fa09-4e62-b359-a00f426dc08b";
const imgVector14 = "https://www.figma.com/api/mcp/asset/1baf5076-b3fb-4e7a-8910-365f0474b393";
const imgVector15 = "https://www.figma.com/api/mcp/asset/fc334619-5eed-49dd-9976-77dcd24357d9";
const imgVector16 = "https://www.figma.com/api/mcp/asset/d25787b8-9912-489d-b1f1-f5f0fb139694";
const imgVector17 = "https://www.figma.com/api/mcp/asset/4d96c8f3-712d-471a-aff3-e57506d55e09";
const imgVector18 = "https://www.figma.com/api/mcp/asset/a3283706-49dd-4698-bbd2-3880939d79e0";
const imgVector19 = "https://www.figma.com/api/mcp/asset/a546c8db-0e33-499f-ad09-09433568357d";
const imgVector20 = "https://www.figma.com/api/mcp/asset/10e8638e-d27a-405d-b182-342f1f8bc377";
const imgVector21 = "https://www.figma.com/api/mcp/asset/4f94505d-b5b6-4e76-b0e9-beb5fa32b73a";
const imgVector22 = "https://www.figma.com/api/mcp/asset/43b306ce-d5d6-4dad-9835-069bb8772bee";
const imgVector23 = "https://www.figma.com/api/mcp/asset/c59d3067-ead7-4b39-b659-59cc2ce469e7";
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/f37616d6-fb2c-4634-ae57-e9aff1e4a08f";
const imgVector24 = "https://www.figma.com/api/mcp/asset/d7380f54-b4dd-48f7-a278-6958e445270f";

export type ButtonProps = {
  className?: string;
  labelSmall?: string;
  labelStandard?: string;
  leftIconSwap?: ReactNode | null;
  rightIconSwap?: ReactNode | null;
  showLeftIcon?: boolean;
  showListIcon?: boolean;
  showRightIcon?: boolean;
  size?: "Standard" | "Small";
  state?: "Default" | "Hover" | "Pressed" | "Loading" | "Disabled" | "Persistent Underline";
  type?: "Primary" | "Secondary" | "Close" | "Tertiary" | "List Button";
};

export function Button({ className, labelSmall = "Small button", labelStandard = "Button label", leftIconSwap = null, rightIconSwap = null, showLeftIcon = false, showListIcon = true, showRightIcon = false, size = "Standard", state = "Default", type = "Primary" }: ButtonProps) {
  if (size === "Small" && type === "List Button" && state === "Loading") {
    return (
      <div className={className || "bg-[#d6d7d9] border-0 border-[#002345] border-solid content-stretch flex h-[30px] items-center justify-center px-[50px] py-[6px] relative rounded-[16px] w-[336px]"} data-node-id="13:557" data-name="Size=Small, Type=List Button, State=Loading">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:558">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse3} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "List Button" && state === "Pressed") {
    return (
      <div className={className || "bg-[#d6d7d9] border-0 border-[#002345] border-solid content-stretch flex items-center justify-between px-[12px] py-[5px] relative rounded-[16px] w-[336px]"} data-node-id="13:559" data-name="Size=Small, Type=List Button, State=Pressed">
        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-node-id="13:560">
          {showListIcon &&
            (leftIconSwap || (
              <div className="relative shrink-0 size-[16px]" data-node-id="13:561" data-name="Icons/travel/seat-y">
                <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:561;2:1085" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
                </div>
              </div>
            ))}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#002345] text-[14px] text-ellipsis" data-node-id="13:562">
            <p className="leading-[20px] text-[14px]">{labelSmall}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:563" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:564" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:564;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "List Button" && state === "Hover") {
    return (
      <div className={className || "bg-[#e2e3e5] border-0 border-[#003d78] border-solid content-stretch cursor-pointer flex items-center justify-between px-[12px] py-[5px] relative rounded-[16px] w-[336px]"} data-node-id="13:565" data-name="Size=Small, Type=List Button, State=Hover">
        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-node-id="13:566">
          {showListIcon &&
            (leftIconSwap || (
              <div className="relative shrink-0 size-[16px]" data-node-id="13:567" data-name="Icons/travel/seat-y">
                <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:567;2:1085" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            ))}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#003d78] text-[14px] text-ellipsis" data-node-id="13:568">
            <p className="leading-[20px] text-[14px]">{labelSmall}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:569" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:570" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:570;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "List Button" && state === "Default") {
    return (
      <div className={className || "bg-[#f6f6f6] border border-[#c9cacc] border-solid content-stretch flex items-center justify-between px-[12px] py-[5px] relative rounded-[16px] w-[336px]"} data-node-id="13:571" data-name="Size=Small, Type=List Button, State=Default">
        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-node-id="13:572">
          {showListIcon &&
            (leftIconSwap || (
              <div className="relative shrink-0 size-[16px]" data-node-id="13:573" data-name="Icons/travel/seat-y">
                <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:573;2:1085" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
                </div>
              </div>
            ))}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:black] text-[14px] text-ellipsis" data-node-id="13:574">
            <p className="leading-[20px] text-[14px]">{labelSmall}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:575" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:576" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:576;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "List Button" && state === "Disabled") {
    return (
      <div className={className || "bg-[#eff0f2] border-0 border-[#c9cacc] border-solid content-stretch flex items-center justify-between px-[12px] py-[5px] relative rounded-[16px] w-[336px]"} data-node-id="13:577" data-name="Size=Small, Type=List Button, State=Disabled">
        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-node-id="13:578">
          {showListIcon &&
            (leftIconSwap || (
              <div className="relative shrink-0 size-[16px]" data-node-id="13:579" data-name="Icons/travel/seat-y">
                <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:579;2:1085" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector6} />
                </div>
              </div>
            ))}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#a3a4a6] text-[14px] text-ellipsis" data-node-id="13:580">
            <p className="leading-[20px] text-[14px]">{labelSmall}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:581" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:582" data-name="Icons/status/info">
            <div className="absolute inset-[8.2%]" data-node-id="I13:582;2:1142" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector7} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "List Button" && state === "Loading") {
    return (
      <div className={className || "bg-[#d6d7d9] border-0 border-[#002345] border-solid content-stretch flex h-[48px] items-center justify-center px-[71px] py-[8px] relative rounded-[24px] w-[336px]"} data-node-id="13:583" data-name="Size=Standard, Type=List Button, State=Loading">
        <div className="relative shrink-0 size-[28px]" data-node-id="13:584">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse2} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "List Button" && state === "Pressed") {
    return (
      <div className={className || "bg-[#d6d7d9] border-0 border-[#002345] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative rounded-[24px] w-[336px]"} data-node-id="13:585" data-name="Size=Standard, Type=List Button, State=Pressed">
        <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-node-id="13:586">
          {showListIcon && (
            <div className="relative shrink-0 size-[24px]" data-node-id="13:587" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:587;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector8} />
              </div>
            </div>
          )}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#002345] text-[16px] text-ellipsis" data-node-id="13:588">
            <p className="leading-[20px] text-[16px]">{labelStandard}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:589" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:590" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:590;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "List Button" && state === "Hover") {
    return (
      <div className={className || "bg-[#e2e3e5] border-0 border-[#003d78] border-solid content-stretch cursor-pointer flex items-center justify-between px-[16px] py-[12px] relative rounded-[24px] w-[336px]"} data-node-id="13:591" data-name="Size=Standard, Type=List Button, State=Hover">
        <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-node-id="13:592">
          {showListIcon && (
            <div className="relative shrink-0 size-[24px]" data-node-id="13:593" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:593;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector9} />
              </div>
            </div>
          )}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#003d78] text-[16px] text-ellipsis" data-node-id="13:594">
            <p className="leading-[20px] text-[16px]">{labelStandard}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:595" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:596" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:596;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "List Button" && state === "Default") {
    return (
      <div className={className || "bg-[#f6f6f6] border border-[#c9cacc] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative rounded-[24px] w-[336px]"} data-node-id="13:597" data-name="Size=Standard, Type=List Button, State=Default">
        <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-node-id="13:598">
          {showListIcon &&
            (leftIconSwap || (
              <div className="relative shrink-0 size-[24px]" data-node-id="13:599" data-name="Icons/travel/seat-y">
                <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:599;2:1085" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector10} />
                </div>
              </div>
            ))}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:black] text-[16px] text-ellipsis" data-node-id="13:600">
            <p className="leading-[20px] text-[16px]">{labelStandard}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:601" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:602" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:602;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "List Button" && state === "Disabled") {
    return (
      <div className={className || "bg-[#eff0f2] border-0 border-[#c9cacc] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative rounded-[24px] w-[336px]"} data-node-id="13:603" data-name="Size=Standard, Type=List Button, State=Disabled">
        <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-node-id="13:604">
          {showListIcon && (
            <div className="relative shrink-0 size-[24px]" data-node-id="13:605" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:605;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector11} />
              </div>
            </div>
          )}
          <div className="flex flex-[1_0_0] flex-col font-bold justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[color:#a3a4a6] text-[16px] text-ellipsis" data-node-id="13:606">
            <p className="leading-[20px] text-[16px]">{labelStandard}</p>
          </div>
        </div>
        <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="13:607" data-name="Right icon">
          <div className="relative shrink-0 size-[16px]" data-node-id="13:608" data-name="Icons/status/info">
            <div className="absolute inset-[8.2%]" data-node-id="I13:608;2:1142" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector7} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Secondary" && state === "Loading") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex h-[30px] items-center justify-center min-w-[120px] px-[50px] py-[6px] relative rounded-[16px]"} data-node-id="13:609" data-name="Size=Small, Type=Secondary, State=Loading">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:610">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse3} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Secondary" && state === "Pressed") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:611" data-name="Size=Small, Type=Secondary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:612" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:612;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[14px] text-center whitespace-nowrap" data-node-id="13:613">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:614" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:614;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Secondary" && state === "Hover") {
    return (
      <div className={className || "bg-[#f9f9f9] border border-[#003d78] border-solid content-stretch cursor-pointer flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:615" data-name="Size=Small, Type=Secondary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:616" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:616;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#003d78] text-[14px] text-center whitespace-nowrap" data-node-id="13:617">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:618" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:618;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Secondary" && state === "Default") {
    return (
      <div className={className || "bg-[white] border border-[#1460aa] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:619" data-name="Size=Small, Type=Secondary, State=Default">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:620" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:620;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[14px] text-center whitespace-nowrap" data-node-id="13:621">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:622" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:622;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Secondary" && state === "Disabled") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#c9cacc] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:623" data-name="Size=Small, Type=Secondary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:624" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:624;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector6} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#a3a4a6] text-[14px] text-center whitespace-nowrap" data-node-id="13:625">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:626" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:626;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector12} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Secondary" && state === "Loading") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex items-center justify-center min-w-[120px] px-[71px] py-[8px] relative rounded-[24px] w-[163px]"} data-node-id="13:627" data-name="Size=Standard, Type=Secondary, State=Loading">
        <div className="relative shrink-0 size-[28px]" data-node-id="13:628">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse2} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Secondary" && state === "Pressed") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:629" data-name="Size=Standard, Type=Secondary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:630" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:630;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[16px] text-center whitespace-nowrap" data-node-id="13:631">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:632" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:632;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Secondary" && state === "Hover") {
    return (
      <div className={className || "bg-[#f9f9f9] border border-[#003d78] border-solid content-stretch cursor-pointer flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:633" data-name="Size=Standard, Type=Secondary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:634" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:634;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#003d78] text-[16px] text-center whitespace-nowrap" data-node-id="13:635">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:636" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:636;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Secondary" && state === "Default") {
    return (
      <div className={className || "bg-[white] border border-[#1460aa] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:637" data-name="Size=Standard, Type=Secondary, State=Default">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:638" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:638;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[16px] text-center whitespace-nowrap" data-node-id="13:639">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:640" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:640;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Secondary" && state === "Disabled") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#c9cacc] border-solid content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:641" data-name="Size=Standard, Type=Secondary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:642" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:642;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector6} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#a3a4a6] text-[16px] text-center whitespace-nowrap" data-node-id="13:643">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:644" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:644;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector12} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Primary" && state === "Loading") {
    return (
      <div className={className || "bg-[#002345] content-stretch flex h-[30px] items-center justify-center min-w-[120px] px-[50px] py-[6px] relative rounded-[16px]"} data-node-id="13:645" data-name="Size=Small, Type=Primary, State=Loading">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:646">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse4} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Primary" && state === "Pressed") {
    return (
      <div className={className || "bg-[#002345] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:647" data-name="Size=Small, Type=Primary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:649" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:649;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[14px] text-center whitespace-nowrap" data-node-id="13:650">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:651" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:651;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector14} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Primary" && state === "Hover") {
    return (
      <div className={className || "bg-[#003d78] content-stretch cursor-pointer flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:652" data-name="Size=Small, Type=Primary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:653" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:653;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[14px] text-center whitespace-nowrap" data-node-id="13:654">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:655" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:655;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector15} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Primary" && state === "Default") {
    return (
      <div className={className || "bg-[#1460aa] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:656" data-name="Size=Small, Type=Primary, State=Default">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:657" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:657;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[14px] text-center whitespace-nowrap" data-node-id="13:658">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:659" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:659;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector15} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Primary" && state === "Disabled") {
    return (
      <div className={className || "bg-[#d6d7d9] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[16px] py-[5px] relative rounded-[16px]"} data-node-id="13:660" data-name="Size=Small, Type=Primary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:661" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:661;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector16} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#6d6d6f] text-[14px] text-center whitespace-nowrap" data-node-id="13:662">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:663" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:663;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Close" && state === "Default") {
    return (
      <div className={className || "bg-[white] content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[32px]"} data-node-id="13:664" data-name="Size=Small, Type=Close, State=Default">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:665" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:665;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector18} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Close" && state === "Hover") {
    return (
      <div className={className || "bg-[#f9f9f9] border border-[#003d78] border-solid content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[32px]"} data-node-id="13:666" data-name="Size=Small, Type=Close, State=Hover">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:667" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:667;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector19} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Close" && state === "Pressed") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[32px]"} data-node-id="13:668" data-name="Size=Small, Type=Close, State=Pressed">
        <div className="relative shrink-0 size-[16px]" data-node-id="13:669" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:669;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector20} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Close" && state === "Hover") {
    return (
      <div className={className || "bg-[#f9f9f9] border border-[#003d78] border-solid content-stretch flex items-center justify-center p-[8px] relative rounded-[24px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[40px]"} data-node-id="13:670" data-name="Size=Standard, Type=Close, State=Hover">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-node-id="13:671" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:671;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector21} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Close" && state === "Default") {
    return (
      <div className={className || "bg-[white] content-stretch flex items-center justify-center p-[8px] relative rounded-[24px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[40px]"} data-node-id="13:672" data-name="Size=Standard, Type=Close, State=Default">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-node-id="13:673" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:673;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector22} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Close" && state === "Pressed") {
    return (
      <div className={className || "bg-[#eff0f2] border border-[#002345] border-solid content-stretch flex items-center justify-center p-[8px] relative rounded-[24px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.15)] size-[40px]"} data-node-id="13:674" data-name="Size=Standard, Type=Close, State=Pressed">
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-node-id="13:675" data-name="Icons/actions/close">
          <div className="absolute inset-[20.83%]" data-node-id="I13:675;2:1769" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Primary" && state === "Loading") {
    return (
      <div className={className || "bg-[#002345] content-stretch flex items-center justify-center min-w-[120px] px-[71px] py-[8px] relative rounded-[24px] w-[163px]"} data-node-id="13:676" data-name="Size=Standard, Type=Primary, State=Loading">
        <div className="relative shrink-0 size-[28px]" data-node-id="13:677">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse1} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Standard" && type === "Primary" && state === "Pressed") {
    return (
      <div className={className || "bg-[#002345] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:678" data-name="Size=Standard, Type=Primary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:679" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:679;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[16px] text-center whitespace-nowrap" data-node-id="13:680">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:681" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:681;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector15} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Primary" && state === "Hover") {
    return (
      <div className={className || "bg-[#003d78] content-stretch cursor-pointer flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:682" data-name="Size=Standard, Type=Primary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:683" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:683;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[16px] text-center whitespace-nowrap" data-node-id="13:684">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:685" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:685;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector15} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Primary" && state === "Disabled") {
    return (
      <div className={className || "bg-[#d6d7d9] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:690" data-name="Size=Standard, Type=Primary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:691" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:691;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector16} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#6d6d6f] text-[16px] text-center whitespace-nowrap" data-node-id="13:692">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:693" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:693;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Default") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:694" data-name="Size=Standard, Type=Tertiary, State=Default">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:695" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:695;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[16px] text-center whitespace-nowrap" data-node-id="13:696">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:697" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:697;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Disabled") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:698" data-name="Size=Standard, Type=Tertiary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:699" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:699;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector16} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#6d6d6f] text-[16px] text-center whitespace-nowrap" data-node-id="13:700">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[24px]" data-node-id="13:701" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:701;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector24} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Pressed") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:702" data-name="Size=Small, Type=Tertiary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:703" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:703;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[14px] text-center whitespace-nowrap" data-node-id="13:704">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[20px] underline">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:705" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:705;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Hover") {
    return (
      <div className={className || "content-stretch cursor-pointer flex gap-[6px] items-center justify-center relative"} data-node-id="13:706" data-name="Size=Small, Type=Tertiary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:707" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:707;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#003d78] text-[14px] text-center whitespace-nowrap" data-node-id="13:708">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[20px] underline">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:709" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:709;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Persistent Underline") {
    return (
      <div className={className || "content-stretch cursor-pointer flex gap-[6px] items-center justify-center relative"} data-node-id="13:710" data-name="Size=Small, Type=Tertiary, State=Persistent Underline">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:711" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:711;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[14px] text-center whitespace-nowrap" data-node-id="13:712">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[20px] underline">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:713" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:713;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Default") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:714" data-name="Size=Small, Type=Tertiary, State=Default">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:715" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:715;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[14px] text-center whitespace-nowrap" data-node-id="13:716">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:717" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:717;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Disabled") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:718" data-name="Size=Small, Type=Tertiary, State=Disabled">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:719" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:719;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector16} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#6d6d6f] text-[14px] text-center whitespace-nowrap" data-node-id="13:720">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:721" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:721;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Pressed") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:722" data-name="Size=Standard, Type=Tertiary, State=Pressed">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:723" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:723;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[16px] text-center whitespace-nowrap" data-node-id="13:724">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[22px] underline">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:725" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:725;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Hover") {
    return (
      <div className={className || "content-stretch cursor-pointer flex gap-[6px] items-center justify-center relative"} data-node-id="13:726" data-name="Size=Standard, Type=Tertiary, State=Hover">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:727" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:727;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#003d78] text-[16px] text-center whitespace-nowrap" data-node-id="13:728">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[22px] underline">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:729" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:729;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Persistent Underline") {
    return (
      <div className={className || "content-stretch cursor-pointer flex gap-[6px] items-center justify-center relative"} data-node-id="13:730" data-name="Size=Standard, Type=Tertiary, State=Persistent Underline">
        {showLeftIcon &&
          (leftIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:731" data-name="Icons/travel/seat-y">
              <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:731;2:1085" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          ))}
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#1460aa] text-[16px] text-center whitespace-nowrap" data-node-id="13:732">
          <p className="[text-decoration-skip-ink:none] decoration-solid leading-[22px] underline">{labelStandard}</p>
        </div>
        {showRightIcon &&
          (rightIconSwap || (
            <div className="relative shrink-0 size-[16px]" data-node-id="13:733" data-name="Icons/arrows/chevron-right">
              <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:733;2:1698" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (size === "Standard" && type === "Tertiary" && state === "Loading") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:734" data-name="Size=Standard, Type=Tertiary, State=Loading">
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[16px] text-center whitespace-nowrap" data-node-id="13:736">
          <p className="leading-[20px]">{labelStandard}</p>
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="13:737" data-name="AC-Material spinner">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse3} />
          </div>
        </div>
      </div>
    );
  }
  if (size === "Small" && type === "Tertiary" && state === "Loading") {
    return (
      <div className={className || "content-stretch flex gap-[6px] items-center justify-center relative"} data-node-id="13:738" data-name="Size=Small, Type=Tertiary, State=Loading">
        <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:#002345] text-[14px] text-center whitespace-nowrap" data-node-id="13:740">
          <p className="leading-[20px]">{labelSmall}</p>
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="13:741" data-name="AC-Material spinner">
          <div className="absolute inset-[0_0_0_10.97%]">
            <img alt="" className="block max-w-none size-full animate-spin" src={imgEllipse3} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={className || "bg-[#1460aa] content-stretch flex gap-[6px] items-center justify-center min-w-[120px] px-[32px] py-[12px] relative rounded-[24px]"} data-node-id="13:686" data-name="Size=Standard, Type=Primary, State=Default">
      {showLeftIcon &&
        (leftIconSwap || (
          <div className="relative shrink-0 size-[16px]" data-node-id="13:687" data-name="Icons/travel/seat-y">
            <div className="absolute inset-[8.31%_16.67%_10.42%_16.67%]" data-node-id="I13:687;2:1085" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector13} />
            </div>
          </div>
        ))}
      <div className="flex flex-col font-bold justify-center leading-[0] relative shrink-0 text-[color:white] text-[16px] text-center whitespace-nowrap" data-node-id="13:688">
        <p className="leading-[20px]">{labelStandard}</p>
      </div>
      {showRightIcon &&
        (rightIconSwap || (
          <div className="relative shrink-0 size-[16px]" data-node-id="13:689" data-name="Icons/arrows/chevron-right">
            <div className="absolute inset-[20.83%_30.09%_16.72%_33.33%]" data-node-id="I13:689;2:1698" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector15} />
            </div>
          </div>
        ))}
    </div>
  );
}