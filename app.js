const API_BASE_URL = const API = "https://students-api-satb.onrender.com/api/students";


document.addEventListener('DOMContentLoaded', () => {
    const studentForm = document.getElementById('studentForm');
    const studentBody = document.getElementById('studentBody');
    const courseFilter = document.getElementById('courseFilter');
    const filterBtn = document.getElementById('filterBtn');
    const clearBtn = document.getElementById('clearBtn');

    // Fetch and display all students
    const fetchStudents = async (course = '') => {
        try {
            const url = course ? `${API_BASE_URL}?course=${course}` : API_BASE_URL;
            const response = await fetch(url);
            const students = await response.json();
            displayStudents(students);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    // Display students in the table
    const displayStudents = (students) => {
        studentBody.innerHTML = '';
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${student.year}</td>
                <td>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            `;
            studentBody.appendChild(row);
        });
    };

    // Add a new student
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const studentData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            course: document.getElementById('course').value,
            year: parseInt(document.getElementById('year').value)
        };

        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            });

            if (response.ok) {
                studentForm.reset();
                fetchStudents();
            } else {
                const error = await response.json();
                alert(`Error: ${error.detail || 'Failed to add student'}`);
            }
        } catch (error) {
            console.error('Error adding student:', error);
        }
    });

    // Delete a student
    window.deleteStudent = async (id) => {
        if (!confirm('Are you sure you want to delete this student?')) return;
        
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchStudents();
            } else {
                alert('Failed to delete student');
            }
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    };

    // Filter by course
    filterBtn.addEventListener('click', () => {
        fetchStudents(courseFilter.value);
    });

    // Clear filter
    clearBtn.addEventListener('click', () => {
        courseFilter.value = '';
        fetchStudents();
    });

    // Initial fetch
    fetchStudents();
});
