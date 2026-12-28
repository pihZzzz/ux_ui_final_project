const courses = [
    { title: "Lifecycle Email Automation & Retention", by: "Hannah Kim", cat: "Marketing", date: "Dec 16, 2026", price: "$29.99", sandbox: false, status: "Pending" },
    { title: "Kubernetes Microservices in Production", by: "Marcus Vance", cat: "Development", date: "Dec 18, 2026", price: "$49.99", sandbox: true, status: "Pending" },
    { title: "B2B SaaS Financial Modeling", by: "Nadia Al-Mansoor", cat: "Business", date: "Dec 18, 2026", price: "$29.99", sandbox: false, status: "Pending" },
    { title: "Motion Choreography in Framer", by: "Liam O'Connor", cat: "Design", date: "Dec 17, 2026", price: "$34.99", sandbox: true, status: "Pending" }
];
const ok = "rounded bg-[#1e5f55] px-4 py-2 text-sm font-semibold text-white";
const no = "rounded border border-red-700 px-4 py-2 text-sm font-semibold text-red-700";
const rows = document.getElementById("rows");

function render() {
    document.getElementById("queue-count").textContent = courses.filter(c => c.status === "Pending").length;
    const pending = courses.filter(c => c.status === "Pending");
    document.getElementById("pending").textContent = pending.length;
    rows.innerHTML = pending.map(c => `<tr>
        <td class="p-4 font-semibold">${c.title}</td><td class="p-4">${c.by}</td><td class="p-4">${c.cat}</td><td class="p-4">${c.date}</td>
        <td class="p-4"><div class="flex gap-2"><button class="${ok}" data-i="${courses.indexOf(c)}" data-set="Approved">Approve</button><button class="${no}" data-i="${courses.indexOf(c)}" data-set="Rejected">Reject</button></div></td>
    </tr>`).join("") || `<tr><td colspan="5" class="p-4">No courses waiting for review.</td></tr>`;
}
rows.addEventListener("click", e => {
    const { i, set } = e.target.dataset;
    if (!set) return;
    courses[i].status = set;
    render();
});

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const x = i => 60 + i * 104;
const y = v => 190 - v * 1.1;
const line = (data, color) => `<polyline fill="none" stroke="${color}" stroke-width="3" points="${data.map((v, i) => `${x(i)},${y(v)}`)}"/>` +
    data.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${color}"><title>${months[i]}: $${v}k</title></circle>`).join("");
document.getElementById("chart").innerHTML =
    [40, 80, 120, 160].map(v => `<line x1="45" x2="590" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="0" y="${y(v) + 4}">$${v}k</text>`).join("") +
    months.map((m, i) => `<text x="${x(i) - 10}" y="215">${m}</text>`).join("") +
    line([76, 89, 99, 114, 127, 142.85], "#a435f0") + line([48, 57, 65, 76, 87, 98], "#1e5f55");

document.getElementById("activity").innerHTML = [
    ["Course Purchase", "Sophia Lin bought TypeScript Bootcamp", "+$19.99", "2 mins ago"],
    ["New Instructor Signup", "Daniel Brooks verified creator profile", "Verified", "14 mins ago"],
    ["Course Purchase", "Omar Farooq bought Python for ML", "+$22.99", "27 mins ago"],
    ["New Instructor Signup", "Priya Nair applied for Design track", "Pending", "45 mins ago"],
    ["Team Bundle Purchase", "Northstar Labs (5 seats)", "+$199.00", "1 hr ago"]
].map(([t, d, v, when]) => `<li class="py-4"><p class="flex justify-between gap-2 font-semibold">${t}<span class="text-sm">${v}</span></p><p class="text-sm text-gray-500">${d}<br>${when}</p></li>`).join("");
render();