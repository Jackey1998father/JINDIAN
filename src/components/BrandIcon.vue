<template>
  <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'heart'">
      <path d="M128 216S24 160 24 88a52 52 0 0 1 104-8 52 52 0 0 1 104 8c0 72-104 128-104 128Z" />
    </template>
    <template v-else-if="name === 'shield'">
      <path d="M40 48h176v64c0 88-88 120-88 120S40 200 40 112Z" /><path d="m88 128 24 24 56-56" />
    </template>
    <template v-else-if="name === 'people'">
      <circle cx="128" cy="88" r="40" /><path d="M64 208a64 64 0 0 1 128 0M196 64a32 32 0 0 1 0 64M224 192a56 56 0 0 0-32-48M60 64a32 32 0 0 0 0 64M32 192a56 56 0 0 1 32-48" />
    </template>
    <template v-else-if="name === 'bulb'">
      <path d="M96 192h64M104 224h48M88 168c-24-16-40-36-40-64a80 80 0 0 1 160 0c0 28-16 48-40 64Z" /><path d="m104 104 24 24 24-24M128 128v40" />
    </template>
    <template v-else-if="name === 'leaf'">
      <path d="M216 40S80 8 40 104c-24 64 40 128 104 104C240 168 216 40 216 40ZM48 208l104-104" />
    </template>
    <template v-else-if="name === 'bowl'">
      <path d="M24 120h208a104 104 0 0 1-208 0ZM80 224h96M80 80V48M128 80V32M176 80V48" />
    </template>
    <template v-else-if="name === 'truck'">
      <path d="M24 64h128v112H24ZM152 104h48l32 40v32h-80M200 104v40h32" /><circle cx="64" cy="192" r="24" /><circle cx="192" cy="192" r="24" />
    </template>
    <template v-else-if="name === 'building'">
      <path d="M40 224V40h120v184M160 104h56v120M16 224h224M72 80h16M112 80h16M72 120h16M112 120h16M72 160h16M112 160h16M88 224v-32h24v32" />
    </template>
    <template v-else-if="name === 'school'">
      <path d="m16 88 112-56 112 56-112 56ZM56 112v72c48 32 96 32 144 0v-72M240 88v80" />
    </template>
    <template v-else-if="name === 'hospital'">
      <path d="M48 224V48h160v176M24 224h208M96 96h64M128 64v64M96 224v-56h64v56" />
    </template>
    <template v-else>
      <path d="M40 128h176m-64-64 64 64-64 64" />
    </template>
  </svg>
</template>
<script setup>
defineProps({ name: { type: String, default: 'arrow' } })
</script>
