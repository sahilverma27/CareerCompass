// Get the form element
const quizForm = document.getElementById('quiz-form');

// Add event listener to handle form submission
quizForm.addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevent form from refreshing the page

    // Capture form data
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const currentClass = document.querySelector('#currentClass').value;
    
    // For now, let's assume the quiz result is manually generated
    const quizResult = 'Software Engineer';  // Example result (Replace with your quiz logic)

    // Prepare the data to be sent to the server
    const quizData = {
        name,
        email,
        gender,
        currentClass,
        quizResult
    };

    // Send the data to your backend using a POST request
    try {
        const response = await fetch('/submit-quiz', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(quizData),
        });

        // Handle the response from the server
        const result = await response.json();
        console.log(result);
        
        // Show success message or redirect to another page
        alert('Quiz submitted successfully!');

    } catch (error) {
        console.error('Error submitting quiz:', error);
        alert('There was an error submitting your quiz. Please try again.');
    }
});
