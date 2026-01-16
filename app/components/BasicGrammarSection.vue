<template>
  <h2 class="text-3xl font-bold text-slate-700 mt-12 mb-6 flex items-center gap-2">
    <span class="px-3 py-1 bg-slate-100 rounded-lg">2</span> Basic Grammar
  </h2>
  <div class="grid gap-6 md:grid-cols-2">
    <TopicCard
      title="Present Tenses"
      description="Explore forms like Simple, Continuous, Perfect, and Perfect Continuous for current actions."
      border-color-class="border-green-700"
      title-color-class="text-green-700"
    >
      <p class="mb-4">
        <NuxtLink to="/present/grammar-structure" class="text-green-600 hover:underline">Present Tenses: Grammar Structure</NuxtLink>
      </p>
      <ul class="list-disc list-inside">
        <li>
          <NuxtLink to="/present/simple" class="text-blue-600 hover:underline">Present Simple Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/present/continuous" class="text-blue-600 hover:underline">Present Continuous Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/present/perfect" class="text-blue-600 hover:underline">Present Perfect Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/present/perfect-continuous" class="text-blue-600 hover:underline">Present Perfect Continuous Examples</NuxtLink>
        </li>
      </ul>
    </TopicCard>

    <TopicCard
      title="Past Tenses"
      description="Learn how to express completed actions, past habits, and events that happened before others."
      border-color-class="border-blue-700"
      title-color-class="text-blue-700"
    >
      <p class="mb-4">
        <NuxtLink to="/past/grammar-structure" class="text-blue-600 hover:underline">Past Tenses: Grammar Structure</NuxtLink>
      </p>
      <ul class="list-disc list-inside">
        <li>
          <NuxtLink to="/past/simple" class="text-blue-600 hover:underline">Past Simple Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/past/continuous" class="text-blue-600 hover:underline">Past Continuous Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/past/perfect" class="text-blue-600 hover:underline">Past Perfect Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/past/perfect-continuous" class="text-blue-600 hover:underline">Past Perfect Continuous Examples</NuxtLink>
        </li>
      </ul>
    </TopicCard>

    <TopicCard
      title="Future Tenses"
      description="Understand how to express future plans, predictions, and scheduled events."
      border-color-class="border-purple-700"
      title-color-class="text-purple-700"
    >
      <p class="mb-4">
        <NuxtLink to="/future/grammar-structure" class="text-purple-600 hover:underline">Future Tenses: Grammar Structure</NuxtLink>
      </p>
      <ul class="list-disc list-inside">
        <li>
          <NuxtLink to="/future/simple" class="text-blue-600 hover:underline">Future Simple Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/future/continuous" class="text-blue-600 hover:underline">Future Continuous Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/future/perfect" class="text-blue-600 hover:underline">Future Perfect Examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/future/perfect-continuous" class="text-blue-600 hover:underline">Future Perfect Continuous Examples</NuxtLink>
        </li>
      </ul>
    </TopicCard>

    <TopicCard
      title="Special Cases"
      description="Master complex structures like Infinitive vs. Gerund usage in sentences."
      border-color-class="border-yellow-700"
      title-color-class="text-yellow-700"
    >
      <ul class="list-disc list-inside">
        <li>
          <NuxtLink to="/special/2-verbs" class="text-yellow-600 hover:underline">2 Verbs: Infinitive vs Gerund</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/special/2-verbs-infinitive-examples" class="text-yellow-600 hover:underline">2 Verbs infinitive examples</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/special/2-verbs-gerund-examples" class="text-yellow-600 hover:underline">2 Verbs gerund examples</NuxtLink>
        </li>
      </ul>
    </TopicCard>
  </div>
</template>