document.addEventListener('DOMContentLoaded', function() {
    
    var students = [];
    const storageKey = 'sis_students';

    // get nav buttons
    const navViewBtn = document.getElementById('btn-view-students');
    const navAddBtn = document.getElementById('btn-add-student');
    
    let pageView = document.getElementById('page-view-students');
    let pageAdd = document.getElementById('page-add-student');
    const pages = [pageView, pageAdd];

    var addStudentForm = document.getElementById('add-student-form');
    const studentListTbody = document.getElementById('student-list-tbody');
    var noStudentsMsg = document.getElementById('no-students-msg');

    function showPage(pageId) {
        // hide all pages first
        for(let i=0; i<pages.length; i++){
            pages[i].classList.remove('active');
        }
        
        const activePage = document.getElementById(pageId);
        if (activePage) {
            activePage.classList.add('active');
        }

        // update nav buttons
        if (pageId === 'page-view-students') {
            navViewBtn.classList.add('active-nav');
            navAddBtn.classList.remove('active-nav');
        } 
        else {
            navAddBtn.classList.add('active-nav');
            navViewBtn.classList.remove('active-nav');
        }
    }

    function renderStudentList() {
        studentListTbody.innerHTML = '';
        
        if(students.length === 0) {
            noStudentsMsg.style.display = 'block';
        }else{
            noStudentsMsg.style.display = 'none';
        }

        for(var i = 0; i < students.length; i++) {
            var student = students[i];
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.major}</td>
                <td>
                    <button class="delete-btn" data-id="${student.id}">
                        Delete
                    </button>
                </td>
            `;
            
            studentListTbody.appendChild(tr);
        }
    }

    function loadStudents() {
        const stored = localStorage.getItem(storageKey);
        if (stored) {
            students = JSON.parse(stored);
        }
    }

    function saveStudents() {
        localStorage.setItem(storageKey, JSON.stringify(students));
    }

    function handleAddStudent(event) {
        event.preventDefault(); 
        
        var id = document.getElementById('studentId').value;
        var name = document.getElementById('fullName').value;
        var email = document.getElementById('email').value;
        var major = document.getElementById('major').value;

        // check if student id already exists
        var exists = false;
        for(var i=0; i<students.length; i++){
            if(students[i].id === id){
                exists = true;
                break;
            }
        }
        
        if (exists) {
            alert("Student ID already exists!");
            return;
        }

        const newStudent = { 
            id: id, 
            name: name, 
            email: email, 
            major: major 
        };
        
        students.push(newStudent);
        console.log('Added student:', newStudent);
        
        saveStudents();
        renderStudentList();
        
        addStudentForm.reset();
        showPage('page-view-students');
    }

    function handleListClick(event) {
        if (event.target.classList.contains('delete-btn')) {
            const studentId = event.target.getAttribute('data-id');
            
            if (confirm('Are you sure you want to delete student ' + studentId + '?')) {
                deleteStudent(studentId);
            }
        }
    }

    function deleteStudent(studentId) {
        // filter out the student
        var newStudents = [];
        for(var i=0; i<students.length; i++){
            if(students[i].id !== studentId){
                newStudents.push(students[i]);
            }
        }
        students = newStudents;
        
        saveStudents();
        renderStudentList();
    }

    // setup event listeners
    navViewBtn.addEventListener('click', function(){ 
        showPage('page-view-students');
    });
    navAddBtn.addEventListener('click', function(){ 
        showPage('page-add-student');
    });
    
    addStudentForm.addEventListener('submit', handleAddStudent);
    studentListTbody.addEventListener('click', handleListClick);

    // load data and show first page
    loadStudents();
    renderStudentList();
    showPage('page-view-students');
});
