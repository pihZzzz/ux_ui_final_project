const courses = [
    { title: "Lifecycle Email Automation & Retention", by: "Hannah Kim", cat: "Marketing", date: "Dec 16, 2026", price: "$29.99", sandbox: false, status: "Pending" },
    { title: "Kubernetes Microservices in Production", by: "Marcus Vance", cat: "Development", date: "Dec 18, 2026", price: "$49.99", sandbox: true, tests: "11 / 11 containers booted cleanly", syllabus: "8 sections · 42 video lectures · 11 Kubernetes sandbox labs covering pod autoscaling, ingress routing, and Prometheus alerts.", status: "Pending" },
    { title: "B2B SaaS Financial Modeling", by: "Nadia Al-Mansoor", cat: "Business", date: "Dec 18, 2026", price: "$29.99", sandbox: false, status: "Pending" },
    { title: "Motion Choreography in Framer", by: "Liam O'Connor", cat: "Design", date: "Dec 17, 2026", price: "$34.99", sandbox: true, status: "Pending" }
];
const ok = "rounded bg-[#1e5f55] px-4 py-2 text-sm font-semibold text-white";
const no = "rounded border border-red-700 px-4 py-2 text-sm font-semibold text-red-700";
const $ = id => document.getElementById(id);
let status = "Pending";
let selected = courses[1];

function render() {
    document.getElementById("queue-count").textContent = courses.filter(c => c.status === "Pending").length;
    $("pending-count").textContent = courses.filter(c => c.status === "Pending").length;
    const q = $("search").value.toLowerCase();
    const list = courses.filter(c => c.status === status && (!$("category").value || c.cat === $("category").value) && `${c.title} ${c.by}`.toLowerCase().includes(q));
    if (!list.includes(selected)) selected = list[0];
    document.querySelectorAll("[data-status]").forEach(b => b.setAttribute("aria-pressed", b.dataset.status === status));
    $("rows").innerHTML = list.map(c => `<tr class="${c === selected ? "bg-purple-50" : ""}">
        <td class="p-4"><button class="flex items-center gap-4 text-left font-semibold" data-i="${courses.indexOf(c)}"><span class="grid h-14 w-20 shrink-0 place-items-center rounded bg-gradient-to-br from-[#222] via-[#eee0f5] to-[#b566f5] text-xl text-white">🎓</span>${c.title}</button></td><td class="p-4">${c.by}</td><td class="p-4">${c.cat}</td><td class="p-4"><span class="rounded-full px-3 py-1 text-sm font-semibold ${c.sandbox ? "bg-teal-100 text-teal-900" : "bg-gray-100"}">${c.sandbox ? "Yes" : "No"}</span></td><td class="p-4 font-bold">${c.price}</td>
    </tr>`).join("") || `<tr><td colspan="5" class="p-4">No courses match. Try another filter.</td></tr>`;
    const c = selected;
    $("drawer").innerHTML = !c ? "<p>Select a course to inspect it.</p>" : `
        <div class="flex items-center justify-between border-b border-gray-300 pb-4"><h2 class="text-xl">Inspection Drawer</h2><span class="rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold">${c.status}</span></div>
        <p class="mt-4 text-lg font-bold">${c.title}</p>
        <p class="text-sm text-gray-500">by ${c.by} · ${c.cat}</p>
        <p class="mt-4 text-sm font-semibold text-gray-500">Promo Video Preview</p>
        <div class="my-2 grid aspect-video place-items-center rounded bg-gradient-to-br from-[#222] via-[#a99bb0] to-[#6b2c9c]"><span class="grid h-16 w-16 place-items-center rounded-full bg-white text-xl">▶</span></div>
        ${c.syllabus ? `<h3 class="mt-6 font-bold">Syllabus Summary</h3><p class="mb-4 text-sm text-gray-500">${c.syllabus}</p>` : ""}
        <div class="flex items-center justify-between gap-3 rounded border border-teal-200 bg-teal-50 p-4"><p class="font-bold">Automated Sandbox Tests<span class="block text-sm font-normal text-teal-800">${c.tests || (c.sandbox ? "All containers booted cleanly" : "No sandbox in this course")}</span></p><span class="rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold">${c.sandbox ? "Passed" : "N/A"}</span></div>
        <label class="mt-4 block text-sm font-semibold">Reviewer feedback / rejection notes
            <textarea id="notes" rows="4" class="mt-1 w-full rounded border border-gray-300 p-3 font-normal">${c.notes || ""}</textarea>
        </label>
        <div class="mt-4 grid grid-cols-2 gap-3"><button class="${ok}" data-set="Approved">Approve</button><button class="${no}" data-set="Rejected">Reject</button></div>`;
}
document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.status) status = b.dataset.status;
    if (b.dataset.i) selected = courses[b.dataset.i];
    if (b.dataset.set) selected.status = b.dataset.set;
    render();
});
$("drawer").addEventListener("input", e => selected.notes = e.target.value);
$("search").addEventListener("input", render);
$("category").addEventListener("change", render);
render();