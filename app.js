document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     TYPEWRITER ENGINE
     - Collects all [data-typewriter] elements in DOM order
     - Types each one character-by-character sequentially
     - Consistent speed: CHAR_SPEED ms per character
     - Adds blinking cursor that moves to next element
  ============================================= */
  const CHAR_SPEED = 10; // ms per character — increased speed (was 30ms)

  const twElements = Array.from(document.querySelectorAll('[data-typewriter]'));
  const originalTexts = twElements.map(el => {
    const text = el.textContent.trim();
    el.textContent = ''; // clear text immediately
    return text;
  });

  // Shared moving cursor element
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';

  function typeElement(index) {
    if (index >= twElements.length) {
      // All done — remove cursor
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      return;
    }

    const el = twElements[index];
    const text = originalTexts[index];

    // Attach cursor to current element
    el.appendChild(cursor);

    let charIndex = 0;

    function typeNextChar() {
      if (charIndex < text.length) {
        // Insert character before cursor
        const charNode = document.createTextNode(text[charIndex]);
        el.insertBefore(charNode, cursor);
        charIndex++;
        setTimeout(typeNextChar, CHAR_SPEED);
      } else {
        // Done with this element — move to next
        setTimeout(() => typeElement(index + 1), CHAR_SPEED * 4);
      }
    }

    typeNextChar();
  }

  // Start typewriter after a small initial delay
  setTimeout(() => typeElement(0), 300);


  /* =============================================
     CONDITIONAL FIELDS — College / Department
  ============================================= */
  const collegeSelect  = document.getElementById('college');
  const otherCollegeGroup = document.getElementById('group-otherCollege');
  const otherCollegeInput = document.getElementById('otherCollege');

  const deptSelect     = document.getElementById('department');
  const otherDeptGroup = document.getElementById('group-otherDepartment');
  const otherDeptInput = document.getElementById('otherDepartment');

  collegeSelect.addEventListener('change', () => {
    const isOther = collegeSelect.value === 'others';
    otherCollegeGroup.style.display = isOther ? 'flex' : 'none';
    isOther
      ? otherCollegeInput.setAttribute('required', 'true')
      : (otherCollegeInput.removeAttribute('required'), otherCollegeInput.value = '', clearError('otherCollege'));
  });

  deptSelect.addEventListener('change', () => {
    const isOther = deptSelect.value === 'others';
    otherDeptGroup.style.display = isOther ? 'flex' : 'none';
    isOther
      ? otherDeptInput.setAttribute('required', 'true')
      : (otherDeptInput.removeAttribute('required'), otherDeptInput.value = '', clearError('otherDepartment'));
  });


  /* =============================================
     FORM VALIDATION
  ============================================= */
  const validators = {
    firstName:       v => v.trim().length > 0,
    lastName:        v => v.trim().length > 0,
    email:           v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone:           v => /^[6-9]\d{9}$/.test(v),
    rollNo:          v => v.trim().length > 0,
    college:         v => v !== '',
    otherCollege:    v => collegeSelect.value !== 'others' || v.trim().length > 0,
    department:      v => v !== '',
    otherDepartment: v => deptSelect.value !== 'others' || v.trim().length > 0,
    yearOfStudy:     v => v !== '',
    terms:           (v, el) => el.checked,
  };

  function showError(id) {
    const g = document.getElementById(`group-${id}`);
    if (g) g.classList.add('error');
  }

  function clearError(id) {
    const g = document.getElementById(`group-${id}`);
    if (g) g.classList.remove('error');
  }

  const allFields = ['firstName','lastName','email','phone','rollNo','college','otherCollege','department','otherDepartment','yearOfStudy','terms'];

  // Live clear on valid input
  allFields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const evt = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(evt, () => {
      const val = el.type === 'checkbox' ? el.checked : el.value;
      if (validators[id](val, el)) clearError(id);
    });
  });

  /* =============================================
     FORM SUBMIT
  ============================================= */
  const form        = document.getElementById('signupForm');
  const successModal = document.getElementById('successModal');
  const closeBtn    = document.getElementById('closeModalBtn');
  const signinLink  = document.getElementById('signinLink');

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    allFields.forEach(id => {
      // Skip hidden conditional fields
      if (id === 'otherCollege'    && collegeSelect.value !== 'others') return;
      if (id === 'otherDepartment' && deptSelect.value    !== 'others') return;

      const el  = document.getElementById(id);
      if (!el) return;
      const val = el.type === 'checkbox' ? el.checked : el.value;
      if (!validators[id](val, el)) { showError(id); valid = false; }
      else clearError(id);
    });

    if (!valid) return;

    // Simulate API call
    const btn = document.getElementById('registerBtn');
    const btnSpan = btn.querySelector('span');
    const origText = btnSpan.textContent;

    btn.disabled = true;
    btnSpan.textContent = 'Assembling...';

    setTimeout(() => {
      successModal.classList.add('active');
      form.reset();
      otherCollegeGroup.style.display = 'none';
      otherDeptGroup.style.display    = 'none';
      btn.disabled = false;
      btnSpan.textContent = origText;
    }, 1200);
  });

  closeBtn.addEventListener('click', () => successModal.classList.remove('active'));

  signinLink.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = 'login.html';
  });
});
