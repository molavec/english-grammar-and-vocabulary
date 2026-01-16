<script setup>
import { computed } from 'vue'

const props = defineProps({
  tenseName: {
    type: String,
    required: true
  }
})

// Tense mapping data based on the original report logic
const tensesData = {
  "Present Simple": { start: -10, end: 10, label: "General Truth / Habit" },
  "Present Continuous": { start: -0.5, end: 0.5, label: "Happening Now" },
  "Present Perfect": { start: -3, end: 0, label: "Past -> Now Link" },
  "Present Perfect Continuous": { start: -4, end: 0, label: "Ongoing until Now" },
  "Past Simple": { start: -6, end: -5.5, label: "Finished Point" },
  "Past Continuous": { start: -7, end: -3, label: "Progress in Past" },
  "Past Perfect": { start: -9, end: -7.5, label: "Earlier Past" },
  "Past Perfect Continuous": { start: -9, end: -5, label: "Started & Continued in Past" },
  "Future Simple": { start: 2.5, end: 3.5, label: "Future Point" },
  "Future Continuous": { start: 3, end: 7, label: "Action in Progress" },
  "Future Perfect": { start: 1, end: 6, label: "Finished by Future" },
  "Future Perfect Continuous": { start: 2, end: 8, label: "Up until Future" }
}

const currentTense = computed(() => tensesData[props.tenseName] || tensesData["Present Simple"])

const barStyle = computed(() => {
  const tData = currentTense.value
  // Map -10 to 10 scale to 0 to 100 percentage
  const startPct = ((tData.start + 10) / 20) * 100
  const endPct = ((tData.end + 10) / 20) * 100
  const width = Math.max(2, endPct - startPct)

  return {
    left: `${startPct}%`,
    width: `${width}%`
  }
})
</script>

<template>
  <div class="print-hidden flex flex-col w-full items-center mb-6">
    <div class="relative w-full px-0">
      <!-- Time Zone Labels -->
      <div class="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
        <span>Past</span>
        <span>Now</span>
        <span>Future</span>
      </div>
      
      <!-- Main Axis Line -->
      <div class="relative w-full h-1 bg-gray-200 rounded-full">
        <!-- Dynamic Tense Bar -->
        <div 
          class="group absolute h-3 top-1/2 -translate-y-1/2 bg-blue-400 rounded-full transition-all duration-500 ease-out shadow-sm cursor-pointer"
          :style="barStyle"
        >
          <!-- Label Popup -->
          <div class="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-blue-600 text-white text-[10px] px-3 py-1.5 rounded-md shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-200">
            {{ currentTense.label }}
            <!-- Tip arrow -->
            <div class="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-blue-600"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>