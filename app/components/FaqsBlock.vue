<script setup lang="ts">
const faqs = [
  {
    question: "What is the main purpose of the <b>English Cheat Sheets</b>?",
    answer: "The main goal of '<b>English Cheat Sheets</b>' is to provide a comprehensive collection of high-quality, printable <b>English grammar</b> guides and <b>English Vocabulary</b> lists. These resources are designed to offer quick, reliable answers to both language learners and educators."
  },
  {
    question: "Who can benefit from these <b>English grammar</b> resources?",
    answer: "Our materials are perfect for ESL students (from basic to advanced levels), teachers looking for structured <b>English grammar</b> classroom materials, and self-learners who need a clear reference to improve their <b>English Vocabulary</b>."
  },
  {
    question: "Do you provide specialized lists like an <b>english nouns list</b> or <b>english verbs list</b>?",
    answer: "Yes! Our <b>English Vocabulary</b> section includes categorized resources such as a detailed <b>english nouns list</b> for daily objects and abstract concepts, as well as an <b>english verbs list</b> featuring common irregular verbs and action words to help you build stronger sentences."
  },
  {
    question: "Are these materials free to use for teaching?",
    answer: "Yes! You are welcome to use these <b>English grammar</b> and <b>English Vocabulary</b> materials in your classroom, tutoring sessions, or for personal study without any cost."
  },
  {
    question: "Can I print the cheat sheets or save them as PDF?",
    answer: "Absolutely. Every page, from our <b>English grammar</b> formulas to our vocabulary guides, is optimized for printing. Simply press Ctrl+P (or Cmd+P on Mac) to print or save the page as a PDF."
  },
  {
    question: "How do I find the <b>English grammar</b> formula for a specific tense?",
    answer: "Navigate to the 'Grammar' section on the home page. There, you can click the 'Formula' link under each <b>English grammar</b> tense category (Present, Past, or Future) to see the structural breakdown."
  },
  {
    question: "What is the difference between the 'Grammar' and 'Special Cases' sections?",
    answer: "The <b>English grammar</b> section focuses on standard tense structures and rules, while 'Special Cases' covers more nuanced topics, such as the specific <b>English Vocabulary</b> used when choosing between Gerunds and Infinitives."
  },
  {
    question: "Do you have audio examples for the <b>English Vocabulary</b>?",
    answer: "Many of our <b>English Vocabulary</b> lists include links to Google Translate audio, allowing you to hear the correct pronunciation of words and sentences to improve your listening skills."
  },
  {
    question: "Are translations available for the vocabulary lists?",
    answer: "Yes, most <b>English Vocabulary</b> items include Spanish translations. This helps Spanish speakers quickly grasp meanings and compare linguistic structures more effectively."
  },
  {
    question: "Can I suggest a new <b>English Vocabulary</b> category?",
    answer: "We love feedback! If there is a specific <b>English Vocabulary</b> category, an <b>english nounslist</b> topic, or a complex <b>English grammar</b> point you'd like to see, please reach out to us through the Digital Writers link in the footer."
  },
  {
    question: "How often do you add new content to the site?",
    answer: "We regularly update the site with new <b>English grammar</b> points, expanded <b>English Vocabulary</b> lists (including updates to our <b>english verbs</b> list), and fresh examples to keep your learning journey up to date."
  }
]
</script>

<template>
  <section class="mt-16 mb-12">
    <h2 class="text-2xl font-bold text-slate-700 mb-8 flex items-center gap-2">
      <span class="px-3 py-1 bg-slate-100 rounded-lg">3</span> Frequently Asked Questions
    </h2>
    
    <div class="grid gap-6 lg:grid-cols-2">
      <div 
        v-for="(faq, index) in faqs" 
        :key="index"
        class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
      >
        <h3 class="text-lg font-semibold text-slate-800 mb-2" v-html="faq.question"></h3>
        <p class="text-slate-600 leading-relaxed text-sm" v-html="faq.answer"></p>
      </div>
    </div>
  </section>
</template>
