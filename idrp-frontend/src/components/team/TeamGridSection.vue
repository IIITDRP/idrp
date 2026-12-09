<script setup lang="ts">
import { computed } from 'vue'
import TeamMemberCard from '@/components/team/TeamMemberCard.vue'
import type { TeamMember } from '@/types/team'

type Props = {
  eyebrow?: string
  title?: string
  description?: string
  members: TeamMember[]
}

const props = withDefaults(defineProps<Props>(), {
  eyebrow: 'Core Team',
  title: 'The Team Behind IDRP',
  description:
    'A dedicated group working across operations, ecosystem building, founder support, and program execution to help innovation move forward.',
})

type Tier = {
  key: string
  label: string
  highlight?: boolean
  // Ordered role patterns; a member's position within the tier follows the first pattern it matches.
  roles: RegExp[]
}

// Hierarchy, top to bottom. Members whose role matches no tier are listed last under "Team".
const tiers: Tier[] = [
  { key: 'leadership', label: 'Leadership', highlight: true, roles: [/\bceo\b|chief executive/i] },
  { key: 'incubation', label: 'Incubation', roles: [/incubation manager/i] },
  { key: 'programs', label: 'Program Associates', roles: [/program associate/i] },
  {
    key: 'tech',
    label: 'Tech Team',
    roles: [/devops/i, /software|developer/i, /engineer/i],
  },
  { key: 'support', label: 'Support Staff', roles: [/technician/i] },
]

type Group = { key: string; label: string; highlight: boolean; members: TeamMember[] }

const groups = computed<Group[]>(() => {
  const buckets = new Map<string, { member: TeamMember; rank: number; index: number }[]>()
  const others: TeamMember[] = []

  props.members.forEach((member, index) => {
    for (const tier of tiers) {
      const rank = tier.roles.findIndex((pattern) => pattern.test(member.role))
      if (rank !== -1) {
        const bucket = buckets.get(tier.key) ?? []
        bucket.push({ member, rank, index })
        buckets.set(tier.key, bucket)
        return
      }
    }
    others.push(member)
  })

  const result: Group[] = tiers
    .filter((tier) => buckets.has(tier.key))
    .map((tier) => ({
      key: tier.key,
      label: tier.label,
      highlight: tier.highlight ?? false,
      members: buckets
        .get(tier.key)!
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map((entry) => entry.member),
    }))

  if (others.length) {
    result.push({ key: 'others', label: 'Team', highlight: false, members: others })
  }
  return result
})
</script>

<template>
  <section class="bg-slate-50 px-6 py-16 md:px-12 lg:px-16 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div
        v-if="members.length === 0"
        class="rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center"
      >
        <p class="text-base font-medium text-slate-600">No members added yet.</p>
      </div>

      <div v-else class="space-y-14">
        <div v-for="group in groups" :key="group.key">
          <div class="mb-6 flex items-center gap-4">
            <span class="h-px flex-1 bg-slate-200" />
            <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              {{ group.label }}
            </h2>
            <span class="h-px flex-1 bg-slate-200" />
          </div>

          <div class="flex flex-wrap justify-center gap-6">
            <div
              v-for="member in group.members"
              :key="member.name"
              class="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              :class="group.highlight ? 'rounded-3xl ring-2 ring-[var(--color-primary)]/40 ring-offset-4 ring-offset-slate-50 shadow-lg' : ''"
            >
              <TeamMemberCard :member="member" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
