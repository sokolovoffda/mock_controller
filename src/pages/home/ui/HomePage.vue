<script setup lang="ts">
import { ModuleLayoutBoard } from '@/features/module-panel'
</script>

<template>
  <main class="min-h-full bg-background text-foreground">
    <header class="border-b px-4 py-3">
      <h1 class="text-lg font-semibold tracking-tight">
        Mock Controller
      </h1>
      <p class="text-sm text-muted-foreground">
        Layout 1–6 · Goose / Handset · click → pressed/released
      </p>
    </header>
    <ModuleLayoutBoard />
  </main>
</template>
