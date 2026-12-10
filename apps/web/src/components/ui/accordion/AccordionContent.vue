<script setup lang="ts">
import { cn } from '@/lib/utils';
import { reactiveOmit } from '@vueuse/core';
import type { AccordionContentProps } from 'reka-ui';
import { AccordionContent } from 'reka-ui';
import type { HTMLAttributes } from 'vue';

const props = defineProps<
    AccordionContentProps & { class?: HTMLAttributes['class'] }
>();

const delegatedProps = reactiveOmit(props, 'class');
</script>

<template>
    <AccordionContent
        v-bind="delegatedProps"
        class="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    >
        <div :class="cn('pt-0 pb-4', props.class)">
            <slot />
        </div>
    </AccordionContent>
</template>
