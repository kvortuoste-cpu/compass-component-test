import { Button } from '../components/Button'
import type { ButtonProps } from '../components/Button'
import { CheckboxInput } from '../components/CheckboxInput'
import type { CheckboxInputProps } from '../components/CheckboxInput'
import { Dropdown } from '../components/Dropdown'
import type { DropdownProps } from '../components/Dropdown'
import { RadioInput } from '../components/RadioInput'
import type { RadioInputProps } from '../components/RadioInput'
import { TextField } from '../components/TextField'
import type { TextFieldProps } from '../components/TextField'
import { TextLink } from '../components/TextLink'
import type { TextLinkProps } from '../components/TextLink'
import { Toggle } from '../components/Toggle'
import type { ToggleProps } from '../components/Toggle'

type ButtonType = NonNullable<ButtonProps['type']>
type ButtonSize = NonNullable<ButtonProps['size']>
type ButtonState = NonNullable<ButtonProps['state']>

type TextLinkType = NonNullable<TextLinkProps['type']>
type TextLinkSize = NonNullable<TextLinkProps['size']>
type TextLinkState = NonNullable<TextLinkProps['state']>

type DropdownState = NonNullable<DropdownProps['state']>
type CheckboxState = NonNullable<CheckboxInputProps['state']>
type RadioState = NonNullable<RadioInputProps['state']>
type TextFieldState = NonNullable<TextFieldProps['state']>
type ToggleUiState = NonNullable<ToggleProps['state']>

export const BUTTON_COLUMNS: { type: ButtonType; size: ButtonSize; label: string }[] = [
  { type: 'Primary', size: 'Standard', label: 'Primary · Standard' },
  { type: 'Primary', size: 'Small', label: 'Primary · Small' },
  { type: 'Secondary', size: 'Standard', label: 'Secondary · Standard' },
  { type: 'Secondary', size: 'Small', label: 'Secondary · Small' },
  { type: 'Tertiary', size: 'Standard', label: 'Tertiary · Standard' },
  { type: 'Tertiary', size: 'Small', label: 'Tertiary · Small' },
  { type: 'Close', size: 'Standard', label: 'Close · Standard' },
  { type: 'Close', size: 'Small', label: 'Close · Small' },
  { type: 'List Button', size: 'Standard', label: 'List · Standard' },
  { type: 'List Button', size: 'Small', label: 'List · Small' },
]

export const TEXT_LINK_COLUMNS: { type: TextLinkType; size: TextLinkSize; label: string }[] = [
  { type: 'No icon', size: 'Standard', label: 'No icon · Standard' },
  { type: 'No icon', size: 'Small', label: 'No icon · Small' },
  { type: 'Left Icon', size: 'Standard', label: 'Left icon · Standard' },
  { type: 'Left Icon', size: 'Small', label: 'Left icon · Small' },
  { type: 'Right Icon', size: 'Standard', label: 'Right icon · Standard' },
  { type: 'Right Icon', size: 'Small', label: 'Right icon · Small' },
  { type: 'Persistent Underline', size: 'Standard', label: 'Persistent · Standard' },
  { type: 'Persistent Underline', size: 'Small', label: 'Persistent · Small' },
  { type: 'List Link', size: 'Standard', label: 'List link · Standard' },
  { type: 'List Link', size: 'Small', label: 'List link · Small' },
]

export const BUTTON_STATES: ButtonState[] = [
  'Default',
  'Hover',
  'Pressed',
  'Loading',
  'Disabled',
]

export const TEXT_LINK_STATES: TextLinkState[] = ['Default', 'Hover', 'Pressed', 'Disabled']

export const DROPDOWN_STATES: DropdownState[] = [
  'Default',
  'Hover',
  'Error',
  'Active',
  'Active_Selected',
  'Filled',
  'Read only',
  'Filled - Error',
  'Disabled',
]

export const DROPDOWN_COLUMNS: { showHintText: boolean; label: string }[] = [
  { showHintText: false, label: 'Hint off' },
  { showHintText: true, label: 'Hint on' },
]

export const CHECKBOX_STATES: CheckboxState[] = [
  'Default',
  'Hover',
  'Selected',
  'Disabled',
  'DisabledSelected',
  'Error',
]

export const RADIO_STATES: RadioState[] = [
  'Default',
  'Hover',
  'Selected',
  'Disabled',
  'DisabledSelected',
  'Error',
]

export const TEXT_FIELD_STATES: TextFieldState[] = [
  'Default',
  'Hover',
  'Focused',
  'Filled',
  'Read only',
  'Validating',
  'Confirmed',
  'Error',
  'Filled - Error',
  'Disabled',
]

export const TEXT_FIELD_COLUMNS: { showHintText: boolean; label: string }[] = [
  { showHintText: false, label: 'Hint off' },
  { showHintText: true, label: 'Hint on' },
]

export const TOGGLE_UI_STATES: ToggleUiState[] = ['default', 'focus', 'disabled']

export const TOGGLE_ON_COLUMNS: { on: boolean; label: string }[] = [
  { on: true, label: 'On' },
  { on: false, label: 'Off' },
]

export const SELECTION_COLUMNS: { showHintText: boolean; label: string }[] = [
  { showHintText: false, label: 'Hint off' },
  { showHintText: true, label: 'Hint on' },
]

export function isValidButtonCombo(type: ButtonType, state: ButtonState): state is ButtonState {
  if (type === 'Close') {
    return state === 'Default' || state === 'Hover' || state === 'Pressed'
  }
  if (state === 'Persistent Underline') {
    return type === 'Tertiary'
  }
  return true
}

export function TextFieldVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {TEXT_FIELD_COLUMNS.map((col) => (
              <th
                key={`tf-${col.label}`}
                className="min-w-[400px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TEXT_FIELD_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {TEXT_FIELD_COLUMNS.map((col) => (
                <td key={`tf-${state}-${col.label}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <TextField
                      state={state}
                      showHintText={col.showHintText}
                      fieldLabel="Departure date"
                      placeholderText={
                        ['Filled', 'Filled - Error', 'Read only', 'Validating', 'Confirmed', 'Focused'].includes(
                          state,
                        )
                          ? '2026-04-12'
                          : 'Select date'
                      }
                      showLeftIcon
                      showRightIcon={state === 'Read only' || state === 'Filled' || state === 'Focused'}
                    />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ToggleVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {TOGGLE_ON_COLUMNS.map((col) => (
              <th
                key={`tg-${col.label}`}
                className="min-w-[140px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TOGGLE_UI_STATES.map((uiState) => (
            <tr key={uiState} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">
                {uiState.charAt(0).toUpperCase()}
                {uiState.slice(1)}
              </td>
              {TOGGLE_ON_COLUMNS.map((col) => (
                <td key={`tg-${uiState}-${col.label}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <Toggle on={col.on} state={uiState} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DropdownVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {DROPDOWN_COLUMNS.map((col) => (
              <th
                key={`dd-${col.label}`}
                className="min-w-[400px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DROPDOWN_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {DROPDOWN_COLUMNS.map((col) => (
                <td key={`dd-${state}-${col.label}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <Dropdown state={state} showHintText={col.showHintText} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function CheckboxVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {SELECTION_COLUMNS.map((col) => (
              <th
                key={`cb-${col.label}`}
                className="min-w-[280px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CHECKBOX_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {SELECTION_COLUMNS.map((col) => (
                <td key={`cb-${state}-${col.label}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <CheckboxInput state={state} showHintText={col.showHintText} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function RadioVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {SELECTION_COLUMNS.map((col) => (
              <th
                key={`rb-${col.label}`}
                className="min-w-[280px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RADIO_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {SELECTION_COLUMNS.map((col) => (
                <td key={`rb-${state}-${col.label}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <RadioInput state={state} showHintText={col.showHintText} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function TextLinkVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {TEXT_LINK_COLUMNS.map((col) => (
              <th
                key={`tl-${col.type}-${col.size}`}
                className="min-w-[140px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TEXT_LINK_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {TEXT_LINK_COLUMNS.map((col) => (
                <td key={`tl-${col.type}-${col.size}-${state}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    <TextLink type={col.type} size={col.size} state={state} />
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ButtonVariantsMatrix() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-white px-2 py-3 font-semibold text-neutral-500">State</th>
            {BUTTON_COLUMNS.map((col) => (
              <th
                key={`btn-${col.type}-${col.size}`}
                className="min-w-[140px] px-2 py-3 text-center text-xs font-semibold text-neutral-600"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {BUTTON_STATES.map((state) => (
            <tr key={state} className="border-t border-neutral-100">
              <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">{state}</td>
              {BUTTON_COLUMNS.map((col) => (
                <td key={`btn-${col.type}-${col.size}-${state}`} className="px-2 py-4 align-middle">
                  <div className="flex justify-center">
                    {isValidButtonCombo(col.type, state) ? (
                      <Button
                        type={col.type}
                        size={col.size}
                        state={state}
                        showLeftIcon={false}
                        showRightIcon={false}
                        showListIcon
                      />
                    ) : (
                      <span className="text-neutral-300">—</span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-neutral-100">
            <td className="sticky left-0 z-10 bg-white px-2 py-4 text-xs font-medium text-neutral-500">
              Persistent underline
            </td>
            {BUTTON_COLUMNS.map((col) => (
              <td key={`btn-${col.type}-${col.size}-pu`} className="px-2 py-4 align-middle">
                <div className="flex justify-center">
                  {col.type === 'Tertiary' ? (
                    <Button
                      type="Tertiary"
                      size={col.size}
                      state="Persistent Underline"
                      showLeftIcon={false}
                      showRightIcon={false}
                      showListIcon
                    />
                  ) : (
                    <span className="text-neutral-300">—</span>
                  )}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
