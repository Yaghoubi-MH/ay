"use client";

import {
  Combobox as ShadcnCombobox,
  ComboboxChip as ShadcnComboboxChip,
  ComboboxChips as ShadcnComboboxChips,
  ComboboxChipsInput as ShadcnComboboxChipsInput,
  ComboboxCollection as ShadcnComboboxCollection,
  ComboboxContent as ShadcnComboboxContent,
  ComboboxEmpty as ShadcnComboboxEmpty,
  ComboboxGroup as ShadcnComboboxGroup,
  ComboboxInput as ShadcnComboboxInput,
  ComboboxItem as ShadcnComboboxItem,
  ComboboxLabel as ShadcnComboboxLabel,
  ComboboxList as ShadcnComboboxList,
  ComboboxSeparator as ShadcnComboboxSeparator,
  ComboboxTrigger as ShadcnComboboxTrigger,
  ComboboxValue as ShadcnComboboxValue,
  useComboboxAnchor as useShadcnComboboxAnchor,
} from "@/components/ui/combobox";
import { type ComponentProps } from "react";

export function Combobox({ ...props }: ComponentProps<typeof ShadcnCombobox>) {
  return <ShadcnCombobox {...props} />;
}

export function ComboboxInput({ ...props }: ComponentProps<typeof ShadcnComboboxInput>) {
  return <ShadcnComboboxInput {...props} />;
}

export function ComboboxContent({ ...props }: ComponentProps<typeof ShadcnComboboxContent>) {
  return <ShadcnComboboxContent {...props} />;
}

export function ComboboxList({ ...props }: ComponentProps<typeof ShadcnComboboxList>) {
  return <ShadcnComboboxList {...props} />;
}

export function ComboboxItem({ ...props }: ComponentProps<typeof ShadcnComboboxItem>) {
  return <ShadcnComboboxItem {...props} />;
}

export function ComboboxGroup({ ...props }: ComponentProps<typeof ShadcnComboboxGroup>) {
  return <ShadcnComboboxGroup {...props} />;
}

export function ComboboxLabel({ ...props }: ComponentProps<typeof ShadcnComboboxLabel>) {
  return <ShadcnComboboxLabel {...props} />;
}

export function ComboboxCollection({ ...props }: ComponentProps<typeof ShadcnComboboxCollection>) {
  return <ShadcnComboboxCollection {...props} />;
}

export function ComboboxEmpty({ ...props }: ComponentProps<typeof ShadcnComboboxEmpty>) {
  return <ShadcnComboboxEmpty {...props} />;
}

export function ComboboxSeparator({ ...props }: ComponentProps<typeof ShadcnComboboxSeparator>) {
  return <ShadcnComboboxSeparator {...props} />;
}

export function ComboboxChips({ ...props }: ComponentProps<typeof ShadcnComboboxChips>) {
  return <ShadcnComboboxChips {...props} />;
}

export function ComboboxChip({ ...props }: ComponentProps<typeof ShadcnComboboxChip>) {
  return <ShadcnComboboxChip {...props} />;
}

export function ComboboxChipsInput({ ...props }: ComponentProps<typeof ShadcnComboboxChipsInput>) {
  return <ShadcnComboboxChipsInput {...props} />;
}

export function ComboboxTrigger({ ...props }: ComponentProps<typeof ShadcnComboboxTrigger>) {
  return <ShadcnComboboxTrigger {...props} />;
}

export function ComboboxValue({ ...props }: ComponentProps<typeof ShadcnComboboxValue>) {
  return <ShadcnComboboxValue {...props} />;
}

export function useComboboxAnchor() {
  return useShadcnComboboxAnchor();
}
