function updateDate() {
    const options = { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    document.getElementById('currentDate').textContent = today;
}

function toggleEdit() {
    const form = document.getElementById('profileForm');
    const inputs = form.querySelectorAll('input, select');
    const editBtn = document.getElementById('editBtn');
    const saveBtn = document.getElementById('saveBtn');
    const buttonGroup = document.getElementById('buttonGroup');
    const isDisabled = inputs[0].disabled;

inputs.forEach(input => {
    input.disabled = !isDisabled;
});

if (isDisabled) {
    editBtn.style.display = 'none';
    saveBtn.style.display = 'inline-block';
    buttonGroup.style.display = 'flex';
} else {
    editBtn.style.display = 'inline-block';
    saveBtn.style.display = 'none';
    buttonGroup.style.display = 'none';
    }
}

function saveChanges() {
    const firstName = document.getElementById('firstName').value;
    const nickname = document.getElementById('nickName').value;
    const email = document.getElementById('firstName').value + '.abdirahim@gmail.com';
            
    document.getElementById('profileEmail').textContent = email;
            
alert('Changes saved successfully!');
    toggleEdit();
}

function cancelEdit() {
    document.getElementById('profileForm').reset();
        toggleEdit();
    }

function addEmail() {
    alert('Feature to add email address coming soon!');
}

updateDate();