const $ = id => document.getElementById(id);

// ===== Dark mode toggle (Tailwind "class" strategy) =====
$("themeBtn").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
});

// ===== Mobile menu =====
$("menuBtn").addEventListener("click", () => {
  const open = $("menu").classList.toggle("hidden") === false;
  $("menu").classList.toggle("flex", open);
  $("menuBtn").setAttribute("aria-expanded", open);
});
$("menu").addEventListener("click", e => {
  if (e.target.tagName === "A" && window.innerWidth < 768) {
    $("menu").classList.add("hidden");
    $("menu").classList.remove("flex");
  }
});

// ===== Interactive task preview =====
const tasks = [
  { text: "Design homepage mockup", tag: "Design", done: true },
  { text: "Write blog post on SEO", tag: "Content", done: false },
  { text: "Fix checkout bug", tag: "Dev", done: false },
  { text: "Client call with Ayesha", tag: "Meeting", done: false },
];
const tagColors = {
  Design: "bg-fuchsia-100 text-fuchsia-700",
  Content: "bg-amber-100 text-amber-700",
  Dev: "bg-sky-100 text-sky-700",
  Meeting: "bg-emerald-100 text-emerald-700",
};

function renderTasks() {
  $("demoTasks").innerHTML = tasks.map((t, i) => `
    <li>
      <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-500 dark:border-slate-800">
        <input type="checkbox" data-i="${i}" ${t.done ? "checked" : ""} class="h-5 w-5 rounded accent-indigo-500">
        <span class="flex-1 text-sm ${t.done ? "text-slate-400 line-through" : ""}">${t.text}</span>
        <span class="rounded-full px-2 py-0.5 text-xs font-bold ${tagColors[t.tag]}">${t.tag}</span>
      </label>
    </li>`).join("");
  const done = tasks.filter(t => t.done).length;
  $("progressLabel").textContent = `${done} of ${tasks.length} done`;
  $("progressBar").style.width = `${(done / tasks.length) * 100}%`;
}
$("demoTasks").addEventListener("change", e => {
  tasks[e.target.dataset.i].done = e.target.checked;
  renderTasks();
});
renderTasks();

// ===== Features =====
const features = [
  ["📋", "Kanban boards", "Drag tasks between To do, Doing and Done."],
  ["📅", "Calendar view", "See every deadline for the whole team at a glance."],
  ["💬", "Comments", "Discuss work right on the task, no more lost chats."],
  ["📎", "File sharing", "Attach designs, docs and screenshots to any task."],
  ["🔔", "Reminders", "Get notified before deadlines, by email or in-app."],
  ["📊", "Reports", "Weekly progress reports for you and your clients."],
];
$("featureGrid").innerHTML = features.map(([icon, title, text]) => `
  <div class="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
    <div class="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-2xl dark:bg-brand-500/10">${icon}</div>
    <h3 class="mt-4 text-lg font-bold">${title}</h3>
    <p class="mt-1 text-slate-600 dark:text-slate-400">${text}</p>
  </div>`).join("");

// ===== Pricing with monthly / yearly switch =====
const plans = [
  { name: "Starter", price: 0, desc: "For freelancers", items: ["Up to 3 people", "5 boards", "Basic reports"] },
  { name: "Team", price: 8, desc: "For small teams", items: ["Up to 20 people", "Unlimited boards", "Calendar view", "Priority support"], featured: true },
  { name: "Business", price: 16, desc: "For agencies", items: ["Unlimited people", "Client portals", "Advanced reports", "Custom branding"] },
];
let yearly = false;

function renderPlans() {
  $("planGrid").innerHTML = plans.map(p => {
    const price = yearly ? Math.round(p.price * 0.8 * 10) / 10 : p.price;
    const f = p.featured;
    return `
    <div class="relative flex flex-col rounded-2xl border p-8 ${f ? "border-brand-500 bg-brand-500 text-white shadow-2xl shadow-brand-500/30 md:-translate-y-3" : "border-slate-200 dark:border-slate-800"}">
      ${f ? '<span class="absolute -top-3 left-8 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-slate-900">Most popular</span>' : ""}
      <h3 class="text-lg font-bold">${p.name}</h3>
      <p class="text-sm ${f ? "text-brand-100" : "text-slate-500"}">${p.desc}</p>
      <p class="mt-6 text-4xl font-extrabold">$${price}<span class="text-base font-medium opacity-70">/user/mo</span></p>
      <ul class="mt-6 flex-1 space-y-2 text-sm">${p.items.map(i => `<li>✓ ${i}</li>`).join("")}</ul>
      <a href="#signup" class="mt-8 rounded-full py-3 text-center font-bold transition ${f ? "bg-white text-brand-600 hover:bg-brand-50" : "bg-slate-900 text-white hover:bg-brand-500 dark:bg-white dark:text-slate-900"}">Choose ${p.name}</a>
    </div>`;
  }).join("");
}
$("billingBtn").addEventListener("click", () => {
  yearly = !yearly;
  $("billingBtn").setAttribute("aria-checked", yearly);
  $("billingBtn").firstElementChild.style.transform = yearly ? "translateX(20px)" : "";
  renderPlans();
});
renderPlans();

// ===== Sign-up form =====
$("signup").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("email").value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  $("signupMsg").textContent = ok ? "🎉 You're on the list! Check your inbox." : "Please enter a valid email address.";
  $("signupMsg").className = `mt-3 h-5 text-sm ${ok ? "text-emerald-600" : "text-rose-500"}`;
  if (ok) $("signup").reset();
});

$("year").textContent = new Date().getFullYear();
