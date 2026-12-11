<template>
  <span
    class="inline-flex items-center justify-center shrink-0 select-none"
    aria-hidden="true"
    v-html="markup"
  />
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';
import type { IconSettings, IconStyleVariant } from '~/types/icon';
import { buildStyledSvg } from '~/utils/svgEngine';

interface Props {
  rawSvg: string;
  styleVariant: IconStyleVariant;
  settings?: IconSettings;
  overrideSize?: number;
  cssVars?: boolean;
}

const props = defineProps<Props>();

const uid = useId();

const CSS_VAR_DUMMY_SETTINGS: IconSettings = {
  size: 24,
  strokeWidth: 2,
  primaryColor: 'currentColor',
  secondaryColor: 'currentColor',
  duotoneOpacity: 0.35,
  absoluteStrokeWidth: false,
};

const markup = computed(() => {
  if (props.cssVars) {
    return buildStyledSvg(props.rawSvg, props.styleVariant, CSS_VAR_DUMMY_SETTINGS, {
      uniqueSuffix: uid.replace(/[:]/g, ''),
      useCssVars: true,
    });
  }
  return buildStyledSvg(props.rawSvg, props.styleVariant, props.settings ?? CSS_VAR_DUMMY_SETTINGS, {
    uniqueSuffix: uid.replace(/[:]/g, ''),
    overrideSize: props.overrideSize,
  });
});
</script>
