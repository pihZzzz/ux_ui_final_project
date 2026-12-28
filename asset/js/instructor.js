const people = [
    ["Dr. Elena Rostova", "Development", "33,590", 4.9, true],
    ["Jonas Schmedtmann", "Development", "18,420", 4.8, true],
    ["David Park", "Business", "9,340", 4.8, true],
    ["Clara Chen", "Design", "6,890", 4.7, true],
    ["Priya Nair", "Design", "4,180", 4.9, false]
];
const rows = document.getElementById("rows");

function render() {
    rows.innerHTML = people.map(([name, track, students, rating, verified], i) => `<tr>
        <td class="p-4 font-semibold">${name}</td><td class="p-4 text-gray-500">${track}</td><td class="p-4">${students}</td><td class="p-4 text-amber-700">${rating} ★</td>
        <td class="p-4">${verified ? '<span class="rounded-full bg-teal-100 px-4 py-1 text-sm font-semibold">Verified</span>' : `<button data-i="${i}" class="rounded bg-[#a435f0] px-4 py-1 text-sm font-semibold text-white">Verify Profile</button>`}</td>
    </tr>`).join("");
}
rows.addEventListener("click", e => {
    if (!e.target.dataset.i) return;
    people[e.target.dataset.i][4] = true;
    render();
});
render();