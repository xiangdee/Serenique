const AFFIRMATIONS = [
  "You are capable of amazing things.",
  "Every day is a fresh start.",
  "You are worthy of love and respect.",
  "Your potential is endless.",
  "You are stronger than you think.",
  "Today is full of possibilities.",
  "You deserve happiness and peace.",
  "Your journey is unique and valuable.",
  "You have the power to create change.",
  "You are enough, just as you are.",
  "Progress, not perfection, is what matters.",
  "You are growing and evolving every day.",
  "Your feelings are valid and important.",
  "You bring value to the world.",
  "Small steps lead to big changes.",
];

export const CATEGORIZED_AFFIRMATIONS: Record<string, string[]> = {
  "General": [
    "I am becoming a better version of myself every day.",
    "I am aligned with the flow of life.",
    "I trust that everything is unfolding for my highest good.",
    "I welcome growth with an open heart.",
    "I deserve peace, clarity, and joy.",
    "I choose to focus on what uplifts my spirit.",
    "I allow good things to come to me.",
    "I breathe deeply and release what I cannot control.",
    "I am exactly where I need to be right now.",
    "I honor my journey and every lesson it brings."
  ],
  "Love": [
    "I am worthy of deep, healthy love.",
    "Love flows to me and through me effortlessly.",
    "I attract relationships that honor my boundaries.",
    "I choose love that feels safe and nourishing.",
    "My heart is open to receiving unconditional love.",
    "I radiate warmth and compassion.",
    "I am surrounded by loving and supportive energy.",
    "I give love freely and receive it with gratitude.",
    "I deserve a love that feels like home.",
    "I am learning to love myself fully and gently."
  ],
  "Career": [
    "I am capable of achieving excellence in all I do.",
    "Success follows me because I take aligned actions.",
    "I attract opportunities that elevate my career.",
    "My skills grow stronger with every challenge.",
    "I am worthy of abundance and recognition.",
    "I create value in every environment I enter.",
    "I am driven, focused, and resilient.",
    "My work has purpose and impact.",
    "I am open to new paths that align with my goals.",
    "I trust myself to make the right professional decisions."
  ],
  "Health": [
    "My body is healing, renewing, and strengthening each day.",
    "I nourish my mind, body, and soul with intention.",
    "I honor the needs of my body with patience.",
    "Every breath I take fills me with life and energy.",
    "I release tension and welcome stillness.",
    "I choose habits that support my wellbeing.",
    "My mind is calm and my body is relaxed.",
    "I am grateful for my healthy and resilient body.",
    "I am committed to living a balanced life.",
    "I treat my body with kindness and respect."
  ],
  "Confidence": [
    "I trust myself completely.",
    "I believe in the power of my voice.",
    "I walk confidently in my purpose.",
    "I am brave enough to take the next step.",
    "I am more capable than I realize.",
    "I embrace challenges with confidence and courage.",
    "I am grounded, powerful, and intentional.",
    "I rise above doubt and fear.",
    "I deserve to take up space in this world.",
    "I am fearless in the pursuit of what sets my soul on fire."
  ],
  "Abundance": [
    "I attract abundance in all forms.",
    "Money flows to me with ease and clarity.",
    "I am open to limitless possibilities.",
    "Prosperity is my natural state.",
    "I deserve financial freedom and stability.",
    "Opportunities arrive exactly when I need them.",
    "I trust the universe to provide for me.",
    "Wealth flows toward me effortlessly.",
    "I celebrate every form of abundance in my life.",
    "My actions create consistent and sustainable wealth."
  ],
  "Mental Clarity": [
    "My mind is clear, calm, and focused.",
    "I choose thoughts that empower me.",
    "I release mental clutter and embrace stillness.",
    "I trust my inner wisdom.",
    "Peace begins within me.",
    "I give myself permission to slow down.",
    "I am grounded in the present moment.",
    "My thoughts support my purpose and growth.",
    "I see situations with clarity and compassion.",
    "Calmness is my natural state."
  ],
  "Self-Worth": [
    "I am worthy of respect and kindness.",
    "My value is not defined by external opinions.",
    "I honor my worth with every decision I make.",
    "I deserve peace, respect, and reciprocity.",
    "I am proud of who I am becoming.",
    "I speak to myself with love and understanding.",
    "I am deserving of all the good that life offers.",
    "My boundaries protect my peace and power.",
    "I treat myself as someone who matters—because I do.",
    "I am enough, exactly as I am."
  ],
  "Healing": [
    "I give myself permission to heal.",
    "My past does not define my future.",
    "Every day I release a little more pain.",
    "I am patient with my healing journey.",
    "I allow myself to feel and let go.",
    "I trust the process of transformation.",
    "My heart is healing in divine timing.",
    "I embrace softness as strength.",
    "I am becoming lighter, freer, and more whole.",
    "Healing is my birthright, and I claim it."
  ],
  "Motivation": [
    "I am capable of achieving anything I commit to.",
    "My progress is steady and powerful.",
    "I take action even when I don’t feel ready.",
    "I am fueled by purpose and discipline.",
    "Every small step moves me closer to victory.",
    "I do not quit—I evolve.",
    "I am focused on the vision, not the obstacles.",
    "My dedication produces results.",
    "I am committed to being better than yesterday.",
    "I am unstoppable when I trust myself."
  ]
};

export const CATEGORIES = Object.keys(CATEGORIZED_AFFIRMATIONS);
export default AFFIRMATIONS;