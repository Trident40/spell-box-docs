<script setup lang="ts">
// The strip at the top of every non-English page: "draft translation", "not translated yet",
// or "the English page changed since". Text comes from ../../i18n.ts.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { strings } from '../../i18n';

const REPO = 'https://github.com/Trident40/spell-box-docs';
const DISCORD = 'https://discord.gg/tkCjNeGZY6';

const { page, frontmatter, localeIndex } = useData();

const code = computed(() => localeIndex.value);
const show = computed(() => code.value !== 'root' && page.value.relativePath.startsWith(`${code.value}/`));
const t = computed(() => strings(code.value));
const englishPath = computed(() => page.value.relativePath.slice(code.value.length + 1));

const parts = computed(() => {
  const n = t.value.notice;
  const links: Record<string, { text: string; href: string }> = {
    discord: { text: 'Discord', href: DISCORD },
    github: {
      text: n.github,
      href: frontmatter.value.sbUntranslated
        ? `${REPO}/blob/main/TRANSLATING.md`
        : `${REPO}/edit/main/translations/${page.value.relativePath}`,
    },
    english: { text: n.english, href: withBase('/' + englishPath.value.replace(/(index)?\.md$/, '')) },
  };
  const lines = [frontmatter.value.sbUntranslated ? n.untranslated : n.draft];
  if (frontmatter.value.sbOutdated) lines.push(n.outdated);
  return lines.map((line) =>
    line.split(/(\{\w+\})/).map((bit) => {
      const key = /^\{(\w+)\}$/.exec(bit)?.[1];
      return key && links[key] ? { link: links[key] } : { text: bit };
    }),
  );
});
</script>

<template>
  <div v-if="show" class="sb-translation-notice" :class="{ untranslated: frontmatter.sbUntranslated, outdated: frontmatter.sbOutdated }">
    <p v-for="(line, i) in parts" :key="i">
      <template v-for="(bit, j) in line" :key="j">
        <a v-if="bit.link" :href="bit.link.href" :target="bit.link.href.startsWith('http') ? '_blank' : undefined" rel="noopener">{{ bit.link.text }}</a>
        <template v-else>{{ bit.text }}</template>
      </template>
    </p>
  </div>
</template>

<style scoped>
.sb-translation-notice {
  margin: 0 0 24px;
  padding: 10px 16px;
  border: 1px solid rgba(214, 178, 94, 0.35);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: rgba(214, 178, 94, 0.07);
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.sb-translation-notice.outdated {
  border-left-color: var(--vp-c-warning-1);
}
.sb-translation-notice p {
  margin: 0;
}
.sb-translation-notice p + p {
  margin-top: 6px;
}
.sb-translation-notice a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
