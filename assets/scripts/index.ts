interface StudentType {
  name: string;
  class: string;
  score: number;
}

const students: StudentType[] = [
{
    name: "Radi Varuna",
    class: "Full Stack A",
    score: 60,
  },
  {
    name: "Budi Santoso",
    class: "Full Stack A",
    score: 68,
  },
  {
    name: "Citra Lestari",
    class: "Full Stack B",
    score: 98,
  },
  {
    name: "Dewi Anggraini",
    class: "Backend Core",
    score: 68,
  },
  {
    name: "Eko Prasetyo",
    class: "Backend Core",
    score: 53,
  },
  {
    name: "Fina Amelia",
    class: "Full Stack A",
    score: 77,
  },
  {
    name: "Gilang Ramadhan",
    class: "Full Stack B",
    score: 66,
  },
  {
    name: "Hani Fitriani",
    class: "Backend Core",
    score: 83,
  },
  {
    name: "Irfan Hakim",
    class: "Full Stack B",
    score: 95,
  },
  {
    name: "Joko Susilo",
    class: "Backend Core",
    score: 83,
  },
];

// Mengambil dan memeriksa elemen HTML
const searchInputElement = document.getElementById("searchInput");
const studentTableBodyElement = document.getElementById("studentTableBody");
const averageScoreElement = document.getElementById("averageScore");

if (
  !(searchInputElement instanceof HTMLInputElement) ||
  !(studentTableBodyElement instanceof HTMLTableSectionElement) ||
  !(averageScoreElement instanceof HTMLElement)
) {
  throw new Error("Elemen HTML Student Dashboard tidak ditemukan");
}

const searchInput: HTMLInputElement = searchInputElement;
const studentTableBody: HTMLTableSectionElement = studentTableBodyElement;
const averageScore: HTMLElement = averageScoreElement;

function calculateAverage(studentData: StudentType[]): number {
  if (studentData.length === 0) {
    return 0;
  }

  const totalScore: number = studentData.reduce(
    function (total: number, student: StudentType): number {
      return total + student.score;
    },
    0,
  );

  const average: number = totalScore / studentData.length;

  return average;
}

function renderStudents(studentData: StudentType[]): void {
  if (studentData.length === 0) {
    studentTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center">
          Data siswa tidak ditemukan
        </td>
      </tr>
    `;

    averageScore.textContent = "0";

    return;
  }

  const tableRows: string = studentData
    .map(function (student: StudentType, index: number): string {
      return `
        <tr>
          <td class="text-center">${index + 1}</td>
          <td>${student.name}</td>
          <td class="text-center">${student.class}</td>
          <td class="text-center">${student.score}</td>
        </tr>
      `;
    })
    .join("");

  studentTableBody.innerHTML = tableRows;

  const average: number = calculateAverage(studentData);

  averageScore.textContent = average.toFixed(1);
}

renderStudents(students);

searchInput.addEventListener("input", function (): void {
  const keyword: string = searchInput.value.toLowerCase().trim();

  const filteredStudents: StudentType[] = students.filter(
    function (student: StudentType): boolean {
      return student.name.toLowerCase().includes(keyword);
    },
  );

  renderStudents(filteredStudents);
});