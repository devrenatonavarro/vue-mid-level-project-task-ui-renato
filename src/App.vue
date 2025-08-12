<template>
  <div class="w-full min-h-dvh bg-slate-950 flex flex-col">
    <header class="sticky top-0 bg-slate-950">
      <div class="custom-container py-4 flex justify-between items-center">
        <h1 class="text-white font-bold">
          <RouterLink to="/">MyApp</RouterLink>
        </h1>
      </div>
    </header>
    <router-view></router-view>
  </div>
</template>
