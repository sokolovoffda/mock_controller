<script setup lang="ts">
import { ModuleLayoutGrid } from '@/entities/module-layout'
</script>

<template>
  <main class="min-h-full bg-background text-foreground">
    <header class="border-b px-4 py-3">
      <h1 class="text-lg font-semibold tracking-tight">
        Mock Controller
      </h1>
      <p class="text-sm text-muted-foreground">
        Layout 1–6 · Goose / Handset · sync to WS modulesinfo
      </p>
    </header>
    <ModuleLayoutGrid />
  </main>
</template>
