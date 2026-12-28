const payouts = [
    ["Dec 15, 2026", "Dr. Elena Rostova", "$14,280", "$9,996", "Paid"],
    ["Dec 15, 2026", "Jonas Schmedtmann", "$11,420", "$7,994", "Paid"],
    ["Jan 01, 2027", "Clara Chen", "$4,120", "$2,884", "Scheduled"],
    ["Jan 01, 2027", "David Park", "$5,580", "$3,906", "Scheduled"]
];
document.getElementById("rows").innerHTML = payouts.map(([date, name, gross, net, status]) => `<tr>
    <td class="p-4 text-gray-500">${date}</td><td class="p-4 font-semibold">${name}</td><td class="p-4">${gross}</td><td class="p-4 font-bold text-[#1e5f55]">${net}</td>
    <td class="p-4"><span class="rounded-full px-4 py-1 text-sm font-semibold ${status === "Paid" ? "bg-teal-100" : "bg-orange-100"}">${status}</span></td>
</tr>`).join("");