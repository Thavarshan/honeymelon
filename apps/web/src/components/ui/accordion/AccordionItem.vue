<script setup lang="ts">
import { cn } from '@/lib/utils';
import { reactiveOmit } from '@vueuse/core';
import type { AccordionItemProps } from 'reka-ui';
import { AccordionItem, useForwardProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';

const props = defineProps<
    AccordionItemProps & { class?: HTMLAttributes['class'] }
>();

const delegatedProps = reactiveOmit(props, 'class');

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
    <AccordionItem v-bind="forwardedProps" :class="cn('border-b', props.class)">
        <slot />
    </AccordionItem>
</template>
