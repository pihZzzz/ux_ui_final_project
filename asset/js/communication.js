const students = {
    sophia: {
        name: "Sophia Lin",
        path: "Lesson 18 · Step 2 · app/actions/enroll.ts",
        wait: "2m",
        firstLine: 7,
        errorLine: 11,
        code: [
            "export async function enrollCourse(formData: FormData) {",
            "  const parsed = EnrollSchema.safeParse({",
            "    courseId: formData.get('id'),",
            "  });",
            "  // Error: Expected 'courseId' key, received 'id'",
            "  return { ok: parsed.success };",
            "}"
        ],
        question: "My Zod schema keeps returning false even when I pass a valid course ID from the form.",
        hint: "Check line 9: your form input name is 'courseId', so use formData.get('courseId') instead of 'id'."
    },
    omar: {
        name: "Omar Farooq",
        path: "Lesson 12 · Step 1 · lib/cache/tags.ts",
        wait: "5m",
        firstLine: 7,
        errorLine: 9,
        code: [
            "export async function updateLessonStatus(id: string) {",
            "  await db.lessons.update({ where: { id }, data: { done: true } });",
            "  // Missing revalidatePath('/my-learning') or revalidateTag",
            "  return { saved: true };",
            "}"
        ],
        question: "After mutating enrollment state, the cached dashboard list still shows stale progress.",
        hint: ""
    },
    maya: {
        name: "Maya Kapoor",
        path: "Lesson 21 · Step 3 · components/Counter.tsx",
        wait: "8m",
        firstLine: 1,
        errorLine: 3,
        code: [
            "export default function Counter() {",
            "  const [count, setCount] = useState(0);",
            "  return <button onClick={setCount(count + 1)}>{count}</button>;",
            "}"
        ],
        question: "My page crashes with too many re-renders.",
        hint: ""
    }
};

const hintBox = document.getElementById("hint");
const feedback = document.getElementById("feedback");
const buttons = document.querySelectorAll("[data-student]");
let current = "sophia";

function showStudent(key) {
    const student = students[key];
    current = key;

    document.getElementById("workspace-title").textContent = `${student.name}'s Workspace`;
    document.getElementById("workspace-path").textContent = student.path;
    document.getElementById("asked-by").textContent = `${student.name} asked (${student.wait} ago):`;
    document.getElementById("question").textContent = `“${student.question}”`;
    hintBox.value = student.hint;
    feedback.textContent = "";

    const lines = student.code.map((text, i) => {
        const number = student.firstLine + i;
        const line = document.createElement("span");
        line.className = number === student.errorLine ? "block bg-red-400/50" : "block";

        const label = document.createElement("span");
        label.className = "inline-block w-12 text-gray-400";
        label.textContent = number;

        line.append(label, text);
        return line;
    });
    document.getElementById("code").replaceChildren(...lines);

    buttons.forEach((button) => {
        button.setAttribute("aria-pressed", button.dataset.student === key);
    });
}

buttons.forEach((button) => {
    button.addEventListener("click", () => showStudent(button.dataset.student));
});

// keep each student's unsent draft when switching
hintBox.addEventListener("input", () => {
    students[current].hint = hintBox.value;
});

document.getElementById("send").addEventListener("click", () => {
    if (!hintBox.value.trim()) {
        feedback.textContent = "Write a hint first.";
        return;
    }
    feedback.textContent = `Hint sent to ${students[current].name}.`;
    hintBox.value = "";
    students[current].hint = "";
});

document.getElementById("status-toggle").addEventListener("change", (event) => {
    const online = event.target.checked;
    document.getElementById("status-text").textContent = online
        ? "Status: Online & Accepting Help Requests"
        : "Status: Paused (Offline)";

    const pill = document.getElementById("status");
    ["border-teal-200", "bg-teal-100", "text-teal-900"].forEach((c) => pill.classList.toggle(c, online));
    ["border-gray-300", "bg-gray-100", "text-gray-600"].forEach((c) => pill.classList.toggle(c, !online));

    const dot = document.getElementById("status-dot");
    dot.classList.toggle("bg-teal-600", online);
    dot.classList.toggle("bg-gray-500", !online);
});

document.querySelectorAll("[data-queue-count]").forEach((badge) => {
    badge.textContent = buttons.length;
});

showStudent(current);
